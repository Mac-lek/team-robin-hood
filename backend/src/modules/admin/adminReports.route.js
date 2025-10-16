const { sequelize } = require('../../models');
const express = require('express');
const router = express.Router();
const {
  getSummaryReport,
  getRevenueReport,
  getBookingsReport,
} = require('./adminReports.controller');
const { requireAuth } = require('../../middleware/auth');
const authorize = require('../../middleware/authorize');

// Routes for admin/owner functionalities
router.get('/summary', requireAuth, authorize(['owner', 'admin']), getSummaryReport);
router.get('/revenue', requireAuth, authorize(['owner', 'admin']), getRevenueReport);
router.get('/bookings', requireAuth, authorize(['owner', 'admin']), getBookingsReport);

module.exports = router;