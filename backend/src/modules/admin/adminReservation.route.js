const express = require('express');
const router = express.Router();
const {
  cancelReservationByOwner,
  reassignReservation,
  getAllReservations
} = require('./adminReservation.controller');
const { requireAuth } = require('../../middleware/auth');
const authorize = require('../../middleware/authorize');

// Routes for managing reservations
router.delete('/:id', requireAuth, authorize(['owner', 'admin']), cancelReservationByOwner); // Cancel reservation
router.put('/:id/reassign', requireAuth, authorize(['owner', 'admin']), reassignReservation); // Reassign reservation
router.get('/all', requireAuth, authorize(['owner', 'admin']), getAllReservations);

module.exports = router;