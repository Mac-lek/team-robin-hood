const express = require('express');
const router = express.Router();

const {
  createAvailability,
  getAvailability,
  deleteAvailability,
} = require('./adminAvailability.controller');

const { requireAuth } = require('../../middleware/auth');
const requireRole = require('../../middleware/requireRole'); // ✅ FIXED

router.post(
  '/cars/:carId/availability',
  requireAuth,
  requireRole(['owner', 'admin']),
  createAvailability
);

router.get(
  '/cars/:carId/availability',
  requireAuth,
  requireRole(['owner', 'admin']),
  getAvailability
);

router.delete(
  '/cars/:carId/availability/:availabilityId',
  requireAuth,
  requireRole(['owner', 'admin']),
  deleteAvailability
);

module.exports = router;