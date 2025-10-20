const express = require('express');
const router = express.Router();
const { 
    getAvailableCars, 
    getCarById,createReservation, 
    updateReservation, 
    getUserReservations, 
    getReservationById,
    cancelReservation
 } = require('./reservation.controller');
const {
    validateGetAvailableCars,
    validateGetCarById,
    validateCreateReservation,
    validateGetUserReservations,
    validateUpdateReservation,
    validateGetReservationById,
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
    validateUpdateReservation,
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


router.get(
    '/:id', 
    requireAuth,
    validateGetReservationById,
    getReservationById
);

router.post(
    '/:id/cancel',
    requireAuth,
    validateGetReservationById,
    cancelReservation
);

module.exports = router;