const express = require('express');
const router = express.Router();
const { signup, login, logout, forgotPassword, resetPassword, completeGuestSignup } = require('./auth.controller');
const { requireAuth } = require("../../middleware/auth")

router.post('/signup', signup);
router.post('/login', login);
router.post('/logout', requireAuth, logout);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);
router.post('/complete-guest-signup', completeGuestSignup);

module.exports = router;