'use strict';

const jwt = require('jsonwebtoken');

const ACCESS_SECRET = process.env.ADMIN_JWT_ACCESS_SECRET || 'dev_admin_access_secret';
const REFRESH_SECRET = process.env.ADMIN_JWT_REFRESH_SECRET || 'dev_admin_refresh_secret';

const ACCESS_TTL = process.env.ADMIN_ACCESS_TOKEN_TTL || '15m';
const REFRESH_TTL = process.env.ADMIN_REFRESH_TOKEN_TTL || '7d';

function signAccessToken(payload = {}) {
  return jwt.sign(payload, ACCESS_SECRET, { expiresIn: ACCESS_TTL });
}

function signRefreshToken(payload = {}) {
  return jwt.sign(payload, REFRESH_SECRET, { expiresIn: REFRESH_TTL });
}

function verifyAccessToken(token) {
  return jwt.verify(token, ACCESS_SECRET);
}

function verifyRefreshToken(token) {
  return jwt.verify(token, REFRESH_SECRET);
}

function buildTokenPayload(user) {
  return {
    sub: user.id,
    email: user.email,
    role: user.accountType,
  };
}

function issueTokens(user) {
  const payload = buildTokenPayload(user);
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);
  return { accessToken, refreshToken };
}

function attachAuthCookies(res, tokens) {
  const secure = process.env.NODE_ENV === 'production';
  const sameSite = secure ? 'none' : 'lax';

  res.cookie('admin_access_token', tokens.accessToken, {
    httpOnly: true,
    secure,
    sameSite,
    maxAge: 15 * 60 * 1000, // 15 minutes
  });

  res.cookie('admin_refresh_token', tokens.refreshToken, {
    httpOnly: true,
    secure,
    sameSite,
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });
}

function clearAuthCookies(res) {
  res.clearCookie('admin_access_token');
  res.clearCookie('admin_refresh_token');
}

module.exports = {
  issueTokens,
  verifyAccessToken,
  verifyRefreshToken,
  attachAuthCookies,
  clearAuthCookies,
};
