'use strict';

const bcrypt = require('bcrypt');
const { User } = require('../../models');
const {
  issueTokens,
  attachAuthCookies,
  clearAuthCookies,
  verifyRefreshToken,
} = require('../../utils/tokenManager');

const SALT_ROUNDS = parseInt(process.env.BCRYPT_SALT_ROUNDS || '12', 10);

function sanitizeUser(userInstance) {
  const data = userInstance.get({ plain: true });
  delete data.passwordHash;
  delete data.refreshTokenHash;
  return data;
}

function validateCredentials({ email, password, firstName, lastName, phoneNumber }) {
  const errors = [];
  if (!firstName) errors.push('firstName is required');
  if (!lastName) errors.push('lastName is required');
  if (!email) errors.push('email is required');
  if (email && !/^\S+@\S+\.\S+$/.test(email)) errors.push('email must be a valid address');
  if (!phoneNumber) errors.push('phoneNumber is required');
  if (!password) errors.push('password is required');
  if (password && password.length < 8) errors.push('password must be at least 8 characters');
  return errors;
}

exports.signup = async (req, res) => {
  try {
    const { firstName, lastName, email, password, phoneNumber } = req.body;

    const validationErrors = validateCredentials({ firstName, lastName, email, password, phoneNumber });
    if (validationErrors.length) {
      return res.status(400).json({ message: 'Invalid input', details: validationErrors });
    }

    const existingUser = await User.scope('withSecrets').findOne({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ message: 'An account with this email already exists' });
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    const user = await User.create({
      firstName,
      lastName,
      email,
      phoneNumber,
      passwordHash,
      accountType: 'admin',
      isVerified: true,
    });

    const tokens = issueTokens(user);
    const refreshTokenHash = await bcrypt.hash(tokens.refreshToken, SALT_ROUNDS);

    await user.update({
      refreshTokenHash,
      lastLoginAt: new Date(),
    });

    attachAuthCookies(res, tokens);

    return res.status(201).json({
      user: sanitizeUser(await user.reload()),
      tokens,
    });
  } catch (error) {
    console.error('Admin signup error:', error);
    return res.status(500).json({ message: 'Failed to create admin account' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.scope('withSecrets').findOne({ where: { email, accountType: 'admin' } });
    if (!user || !user.passwordHash) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const passwordMatches = await bcrypt.compare(password, user.passwordHash);
    if (!passwordMatches) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const tokens = issueTokens(user);
    const refreshTokenHash = await bcrypt.hash(tokens.refreshToken, SALT_ROUNDS);

    await user.update({
      refreshTokenHash,
      lastLoginAt: new Date(),
    });

    attachAuthCookies(res, tokens);

    return res.status(200).json({
      user: sanitizeUser(await user.reload()),
      tokens,
    });
  } catch (error) {
    console.error('Admin login error:', error);
    return res.status(500).json({ message: 'Failed to login admin' });
  }
};

exports.refresh = async (req, res) => {
  try {
    const refreshToken = req.cookies?.admin_refresh_token || req.body?.refreshToken;
    if (!refreshToken) {
      return res.status(401).json({ message: 'Refresh token missing' });
    }

    let payload;
    try {
      payload = verifyRefreshToken(refreshToken);
    } catch (error) {
      console.error('Invalid admin refresh token:', error.message);
      return res.status(401).json({ message: 'Invalid refresh token' });
    }

    const user = await User.scope('withSecrets').findByPk(payload.sub);
    if (!user || user.accountType !== 'admin' || !user.refreshTokenHash) {
      return res.status(401).json({ message: 'Refresh token rejected' });
    }

    const matches = await bcrypt.compare(refreshToken, user.refreshTokenHash);
    if (!matches) {
      return res.status(401).json({ message: 'Refresh token rejected' });
    }

    const tokens = issueTokens(user);
    const refreshTokenHash = await bcrypt.hash(tokens.refreshToken, SALT_ROUNDS);

    await user.update({
      refreshTokenHash,
      lastLoginAt: new Date(),
    });

    attachAuthCookies(res, tokens);

    return res.status(200).json({
      user: sanitizeUser(await user.reload()),
      tokens,
    });
  } catch (error) {
    console.error('Admin refresh error:', error);
    return res.status(500).json({ message: 'Failed to refresh token' });
  }
};

exports.logout = async (req, res) => {
  try {
    if (req.admin) {
      await req.admin.update({ refreshTokenHash: null });
    }

    clearAuthCookies(res);
    return res.status(200).json({ message: 'Logged out successfully' });
  } catch (error) {
    console.error('Admin logout error:', error);
    return res.status(500).json({ message: 'Failed to logout admin' });
  }
};

exports.me = async (req, res) => {
  try {
    const user = await User.findByPk(req.adminId);
    if (!user) {
      return res.status(404).json({ message: 'Admin not found' });
    }
    return res.status(200).json({ user: sanitizeUser(user) });
  } catch (error) {
    console.error('Admin profile error:', error);
    return res.status(500).json({ message: 'Failed to fetch admin profile' });
  }
};
