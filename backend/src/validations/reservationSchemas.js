const Joi = require('joi');

/**
 * @description Schema for validating the query parameters for fetching available cars.
 */
const getAvailableCarsSchema = Joi.object({
    pickupLocation: Joi.string().trim().required(),
    dropoffLocation: Joi.string().trim(),
    startDate: Joi.date().iso().required().messages({
        'date.format': 'Start date must be in ISO 8601 format (e.g., YYYY-MM-DD)'
    }),
    endDate: Joi.date().iso().greater(Joi.ref('startDate')).required().messages({
        'date.format': 'End date must be in ISO 8601 format (e.g., YYYY-MM-DD)',
        'date.greater': 'End date must be after the start date'
    }),
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).default(10)
});

/**
 * @description Schema for validating the ID parameter when fetching a single car.
 */
const getCarByIdSchema = Joi.object({
    id: Joi.number().integer().positive().required()
});

/**
 * @description Schema for validating the body of a reservation creation request.
 */
const createReservationSchema = Joi.object({
    carId: Joi.number().integer().positive().required(),
    startDate: Joi.date().iso().min('now').required().messages({
        'date.format': 'Start date must be in ISO 8601 format (e.g., YYYY-MM-DD)',
        'date.min': 'Start date cannot be in the past'
    }),
    endDate: Joi.date().iso().greater(Joi.ref('startDate')).required().messages({
        'date.format': 'End date must be in ISO 8601 format (e.g., YYYY-MM-DD)',
        'date.greater': 'End date must be after the start date'
    }),
    pickupLocation: Joi.string().trim().required(),
    dropoffLocation: Joi.string().trim().required(),
    
    // Guest-specific fields. They are optional in the schema because the controller
    // itself contains the logic to conditionally require them if no authenticated user is found.
    firstName: Joi.string().trim().optional(),
    lastName: Joi.string().trim().optional(),
    email: Joi.string().email().optional(),
    phoneNumber: Joi.string().trim().optional(),
    driverLicenseNumber: Joi.string().trim().optional()
});

module.exports = {
    getAvailableCarsSchema,
    getCarByIdSchema,
    createReservationSchema
};