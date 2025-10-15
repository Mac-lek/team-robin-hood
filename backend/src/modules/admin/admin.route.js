'use strict';

const express = require('express');
const router = express.Router();
const controller = require('./admin.controller');
const adminAuth = require('../../middleware/adminAuth');

router.post('/signup', controller.signup);
router.post('/login', controller.login);
router.post('/refresh', controller.refresh);
router.post('/logout', adminAuth, controller.logout);
router.get('/me', adminAuth, controller.me);

module.exports = router;
