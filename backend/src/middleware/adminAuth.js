'use strict';

const { verifyAccessToken } = require('../utils/tokenManager');
const { User } = require('../models');

module.exports = async function adminAuth(req, res, next) {
  try {
    const headerToken = req.headers.authorization?.split(' ')[1];
    const cookieToken = req.cookies?.admin_access_token;
    const token = headerToken || cookieToken;

    if (!token) {
      return res.status(401).json({ message: 'Admin authentication required' });
    }

    const payload = verifyAccessToken(token);

    const user = await User.findByPk(payload.sub);
    if (!user || user.accountType !== 'admin') {
      return res.status(403).json({ message: 'Forbidden' });
    }

    req.admin = user;
    req.adminId = user.id;
    req.user = user;
    req.userId = user.id;

    next();
  } catch (error) {
    console.error('adminAuth middleware error:', error.message);
    return res.status(401).json({ message: 'Invalid or expired admin token' });
  }
};
