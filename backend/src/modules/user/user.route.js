const express = require('express');
const { getProfile, updateProfile } = require('./user.controller');
const {requireAuth }= require('../../middleware/auth');

const router = express.Router();



router.get('/profile', requireAuth, getProfile);
router.put('/profile', requireAuth, updateProfile);

module.exports = router;
