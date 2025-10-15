'use strict';

const express = require('express');
const router = express.Router();
const adminAuth = require('../../middleware/adminAuth');
const reservationController = require('../reservation/reservation.controller');

router.get('/upcoming', adminAuth, reservationController.getUpcomingReservationsAdmin);

module.exports = router;
