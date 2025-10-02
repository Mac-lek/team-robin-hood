const express = require('express');
const createAuthMiddleware = require('../../middleware/auth');
const { getProfile, updateProfile } = require('./user.controller');

const router = express.Router();

// Default middleware uses real Supabase client
const authMiddleware = createAuthMiddleware();

router.get('/profile', authMiddleware, getProfile);
router.put('/profile', authMiddleware, updateProfile);

module.exports = router;
