const express = require('express');
const router = express.Router();
const {
  createAvailability,
  getAvailability,
  updateAvailability,
  deleteAvailability,
} = require('./adminAvailability.controller'); // Ensure these functions exist
const { requireAuth } = require('../../middleware/auth');
const authorize = require('../../middleware/authorize');

// Routes for managing car availability
router.post('/', requireAuth, authorize(['owner', 'admin']), createAvailability);
router.get('/:carId', requireAuth, authorize(['owner', 'admin']), getAvailability);
router.put('/:carId/:availabilityId', requireAuth, authorize(['owner', 'admin']), updateAvailability); // Added PUT route
router.delete('/:carId/:availabilityId', requireAuth, authorize(['owner', 'admin']), deleteAvailability);

module.exports = router;