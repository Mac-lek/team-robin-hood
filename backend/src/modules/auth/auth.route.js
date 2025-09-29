const express = require('express');
const router = express.Router();
const { signup, login, logout } = require('./auth.controller');

// Auth routes
router.post('/signup', signup);
router.post('/login', login);
router.post('/logout', logout);

module.exports = router;
