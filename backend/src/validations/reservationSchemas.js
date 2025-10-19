const Joi = require('joi');
const today = new Date();
today.setHours(0, 0, 0, 0);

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

const idParamSchema = Joi.object({
    id: Joi.number().integer().positive().required(),
});

// --- Schema for GUESTS ---
const guestReservationSchema = Joi.object({
    carId: Joi.number().integer().positive().required(),
    startDate: Joi.date().iso().min(today).required(),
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
}).unknown(false);

// --- Schema for LOGGED-IN USERS ---
const loggedInUserReservationSchema = Joi.object({
    carId: Joi.number().integer().positive().required(),
    startDate: Joi.date().iso().min(today).required(),
    endDate: Joi.date().iso().min(Joi.ref('startDate')).required(),
    pickupLocation: Joi.string().trim().min(3).required(),
    dropoffLocation: Joi.string().trim().min(3).required(),
    specialRequests: Joi.string().trim().optional().allow(''),
    firstName: Joi.string().optional().allow(''),
    lastName: Joi.string().optional().allow(''),
    email: Joi.string().email().optional().allow(''),
    phoneNumber: Joi.string().optional().allow(''),
    driverLicenseNumber: Joi.string().optional().allow(''),
    promoCode: Joi.string().optional().allow('')
}).unknown(false);

// Schema for PATCH /reservations/:id
const updateReservationSchema = Joi.object({
    startDate: Joi.date().iso().min('now').messages({
        'date.format': 'Start date must be in YYYY-MM-DD format',
        'date.min': 'Start date cannot be in the past'
    }),
    // -
    endDate: Joi.when('startDate', {
        // if 'startDate' exists in the request...
        is: Joi.exist(),
        // then 'endDate' must be after it.
        then: Joi.date().iso().min(Joi.ref('startDate')).messages({
            'date.min': 'End date must be on or after the start date'
        }),
        // else, just validate it as a date.
        otherwise: Joi.date().iso()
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
    idParamSchema,
    guestReservationSchema,
    loggedInUserReservationSchema,
    updateReservationSchema,
    getUserReservationsSchema
};