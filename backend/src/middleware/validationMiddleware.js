const {
  getAvailableCarsSchema,
  idParamSchema,
  guestReservationSchema,
  loggedInUserReservationSchema,
  getUserReservationsSchema,
  updateReservationSchema
} = require('../validations/reservationSchemas');


// Small helper for uniform Joi error formatting
const formatJoiErrors = (error) =>
  error.details.map((d) => ({
    field: d.path.join('.'),
    message: d.message.replace(/['"]/g, ''),
  }));

// Generic validator for params/query/body
const validate = (schema, property) => (req, res, next) => {
  const { error } = schema.validate(req[property], {
    abortEarly: false,
    allowUnknown: false,
  });

  if (error) {
    return res.status(400).json({
      status: 'error',
      message: 'Validation failed',
      errors: formatJoiErrors(error),
    });
  }

  next();
};


const validateCreateReservation = (req, res, next) => {
  const localUser = req.user;
  const isGuest = !localUser;

  const schema = isGuest ? guestReservationSchema : loggedInUserReservationSchema;

    console.log('validateCreateReservation — localUser present?', !!localUser);


    const { error } = schema.validate(req.body, { abortEarly: false, allowUnknown: false });

    if (error) {
      return res.status(400).json({
        status: 'error',
        message: 'Validation failed',
        errors: formatJoiErrors(error),
      });
    }

    next();
};


const validateUpdateReservation = (req, res, next) => {
  const { error: paramsError } = idParamSchema.validate(req.params, { abortEarly: false });
  if (paramsError) {
    return res.status(400).json({
      status: 'error',
      message: 'Invalid reservation ID',
      errors: formatJoiErrors(paramsError),
    });
  }

  const { error: bodyError } = updateReservationSchema.validate(req.body, {
    abortEarly: false,
    allowUnknown: false,
  });

  if (bodyError) {
    return res.status(400).json({
      status: 'error',
      message: 'Validation failed',
      errors: formatJoiErrors(bodyError),
    });
  }

  next();
};


module.exports = {
  validateGetAvailableCars: validate(getAvailableCarsSchema, 'query'),
  validateGetCarById: validate(idParamSchema, 'params'),
  validateCreateReservation,
  validateGetUserReservations: validate(getUserReservationsSchema, 'query'),
  validateUpdateReservation,
  validateGetReservationById: validate(idParamSchema, 'params'),
};