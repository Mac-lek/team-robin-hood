const express = require('express');
const router = express.Router();
const { getAvailableCars, getCarById,createReservation, updateReservation, getUserReservations, confirmReservation, getReservationById } = require('./reservation.controller');
const {
    validateGetAvailableCars,
    validateGetCarById,
    validateCreateReservation,
    validateGetUserReservations,
    validateUpdateReservationParams,
    validateUpdateReservationBody,
} = require('../../middleware/validationMiddleware');
const {  requireAuth, identifyUser } = require('../../middleware/auth');



// GET /api/cars/available
// Searches and filters cars based on date and location.
router.get(
    '/cars/available', 
    validateGetAvailableCars, 
    getAvailableCars
);

// GET /api/cars/:id
// Retrieves detailed information about a single car.
router.get(
    '/cars/:id', 
    validateGetCarById, 
    getCarById
);

router.patch(
    '/:id',
    requireAuth,
    validateUpdateReservationParams,
    validateUpdateReservationBody,
    updateReservation
);

router.get(
    '/my-reservations',
    requireAuth,
    validateGetUserReservations,
    getUserReservations
);

router.post(
    '/createreservation', 
    identifyUser,       
    validateCreateReservation,
    createReservation
);

router.post(
    '/confirm-reservation',
    requireAuth,
    confirmReservation
);

router.get(
    '/:id', 
    requireAuth,
    validateUpdateReservationParams,
    getReservationById
);

module.exports = router;