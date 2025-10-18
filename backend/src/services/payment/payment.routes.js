const express = require('express');
const router = express.Router();
const { requireAuth, identifyUser } = require('../../middleware/auth');
const authorize = require('../../middleware/authorize');
const {
  payForReservation,
  getPaymentHistory,
  getAdminAnalytics
} = require('./payment.controller');
const { handleWebhook } = require("./payment.webhookhandler");

// Trigger payment for a reservation (logged-in users only)
router.post('/reservations/:id/pay', requireAuth, payForReservation);

router.post("/webhook", handleWebhook); 

// User payment history
router.get('/history', requireAuth, getPaymentHistory);

// Admin analytics
router.get('/admin/analytics', requireAuth, authorize(['owner', 'admin']), getAdminAnalytics);

module.exports = router;