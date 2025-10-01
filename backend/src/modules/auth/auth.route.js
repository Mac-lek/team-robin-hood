const express = require('express');
const router = express.Router();
const { signup, login, logout, getProfile, updateProfile, forgotPassword, resetPassword } = require('./auth.controller');

// Auth routes
router.post('/signup', signup);
router.post('/login', login);
router.post('/logout', logout);
router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);

module.exports = router;