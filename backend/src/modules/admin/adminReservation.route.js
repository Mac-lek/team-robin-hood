const express = require('express');
const router = express.Router();
const {
  cancelReservationByOwner,
  reassignReservation,
} = require('./adminReservation.controller');
const { requireAuth } = require('../../middleware/auth');
const requireRole = require('../../middleware/requireRole'); // ✅ FIXED

router.delete(
  '/reservations/:id',
  requireAuth,
  requireRole(['owner', 'admin']),
  cancelReservationByOwner
);
router.put(
  '/reservations/:id/reassign',
  requireAuth,
  requireRole(['owner', 'admin']),
  reassignReservation
);

module.exports = router;