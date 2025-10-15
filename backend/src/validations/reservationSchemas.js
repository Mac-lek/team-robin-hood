const Joi = require('joi');

const getAvailableCarsSchema = Joi.object({
    pickupLocation: Joi.string().trim().min(3).required(),
    startDate: Joi.date().iso().required().messages({
        'date.format': 'Start date must be in YYYY-MM-DD format',
    }),
    endDate: Joi.date().iso().min(Joi.ref('startDate')).required().messages({
        'date.format': 'End date must be in YYYY-MM-DD format',
        'date.min': 'End date must be on or after the start date',
    }),
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).default(10),
});

const getCarByIdSchema = Joi.object({
    id: Joi.number().integer().positive().required(),
});

// --- Schema for GUESTS ---
const guestReservationSchema = Joi.object({
    carId: Joi.number().integer().positive().required(),
    startDate: Joi.date().iso().min('now').required(),
    endDate: Joi.date().iso().min(Joi.ref('startDate')).required(),
    pickupLocation: Joi.string().trim().min(3).required(),
    dropoffLocation: Joi.string().trim().min(3).required(),
    // Guest-specific fields
    firstName: Joi.string().trim().min(2).required(),
    lastName: Joi.string().trim().min(2).required(),
    email: Joi.string().email().required(),
    phoneNumber: Joi.string().trim().min(10).required(),
    driverLicenseNumber: Joi.string().trim().min(5).required(),
    promoCode: Joi.string().trim().optional().allow(''), // Promo code is allowed
    specialRequests: Joi.string().trim().optional().allow('')
});

// --- Schema for LOGGED-IN USERS ---
const loggedInUserReservationSchema = Joi.object({
    carId: Joi.number().integer().positive().required(),
    startDate: Joi.date().iso().min('now').required(),
    endDate: Joi.date().iso().min(Joi.ref('startDate')).required(),
    pickupLocation: Joi.string().trim().min(3).required(),
    dropoffLocation: Joi.string().trim().min(3).required(),
    paystackReference: Joi.string().trim().required(), // Payment is required
    specialRequests: Joi.string().trim().optional().allow('')
});

// Schema for PATCH /reservations/:id
const updateReservationSchema = Joi.object({
    // Fields that can be updated
    startDate: Joi.date().iso().min('now').messages({
        'date.format': 'Start date must be in YYYY-MM-DD format',
        'date.min': 'Start date cannot be in the past'
    }),
    endDate: Joi.date().iso().min(Joi.ref('startDate')).messages({
        'date.min': 'End date must be on or after the start date'
    }),
    pickupLocation: Joi.string().trim().min(3),
    dropoffLocation: Joi.string().trim().min(3),
    specialRequests: Joi.string().trim().allow('').optional()
}).min(1); 

const getUserReservationsSchema = Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).default(10),
});


module.exports = {
    getAvailableCarsSchema,
    getCarByIdSchema,
    guestReservationSchema,
    loggedInUserReservationSchema,
    updateReservationSchema,
    getUserReservationsSchema
};