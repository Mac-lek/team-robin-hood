const express = require('express');
const { getProfile, updateProfile, getAllUsers } = require('./user.controller');
const {requireAuth }= require('../../middleware/auth');

const router = express.Router();



router.get('/profile', requireAuth, getProfile);
router.put('/profile', requireAuth, updateProfile);
router.get('/all', requireAuth, getAllUsers)

module.exports = router;
;