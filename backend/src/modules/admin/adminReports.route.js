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
router.get('/reports/summary', requireAuth, authorize(['owner', 'admin']), getSummaryReport);
router.get('/reports/revenue', requireAuth, authorize(['owner', 'admin']), getRevenueReport);
router.get('/reports/bookings', requireAuth, authorize(['owner', 'admin']), getBookingsReport);

module.exports = router;