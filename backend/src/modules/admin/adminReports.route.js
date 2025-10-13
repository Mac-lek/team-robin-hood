const express = require('express');
const router = express.Router();
const {
  getSummaryReport,
  getRevenueReport,
  getBookingsReport,
} = require('./adminReports.controller');
const { requireAuth } = require('../../middleware/auth');
const requireRole = require('../../middleware/requireRole');

router.get('/reports/summary', requireAuth, requireRole(['owner', 'admin']), getSummaryReport);
router.get('/reports/revenue', requireAuth, requireRole(['owner', 'admin']), getRevenueReport);
router.get('/reports/bookings', requireAuth, requireRole(['owner', 'admin']), getBookingsReport);

module.exports = router;