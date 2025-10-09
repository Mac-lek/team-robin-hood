const express = require('express');
const router = express.Router();
const { getAvailableCars, getCarById,createReservation } = require('./reservation.controller');
const validationMiddleware = require('../../middleware/validationMiddleware');
const guestMiddleware = require('../../middleware/guestMiddleware');
const createAuthMiddleware = require('../../middleware/auth');
const authMiddleware = createAuthMiddleware();
const {
    getAvailableCarsSchema,
    getCarByIdSchema,
    createReservationSchema
} = require('../../validations/reservationSchemas');


// GET /api/cars/available
// Searches and filters cars based on date and location.
router.get(
    '/cars/available', 
    validationMiddleware(getAvailableCarsSchema, 'query'), 
    getAvailableCars
);

// GET /api/cars/:id
// Retrieves detailed information about a single car.
router.get(
    '/cars/:id', 
    validationMiddleware(getCarByIdSchema, 'params'), 
    getCarById
);


// --- Reservation Endpoints ---

// POST /api/reservations/user
// FIRM RESERVE: Requires authentication (logged-in user) and validates the reservation data.
router.post(
    '/reservations/user', 
    authMiddleware, // Authenticates and attaches req.user (which contains the ID)
    validationMiddleware(createReservationSchema, 'body'), 
    createReservation
);

// POST /api/reservations/guest
// SOFT RESERVE: Requires a visitor ID (guestMiddleware) and full guest details.
router.post(
    '/reservations/guest', 
    guestMiddleware, // Attaches req.guestId
    validationMiddleware(createReservationSchema, 'body'), 
    createReservation
);


module.exports = router;