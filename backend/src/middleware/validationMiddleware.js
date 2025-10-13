const {
  getAvailableCarsSchema,
  getCarByIdSchema,
  baseReservationSchema,
  guestReservationSchema,
  getUserReservationsSchema,
  updateReservationSchema
} = require('../validations/reservationSchemas');



const validate = (schema, property) => (req, res, next) => {
  const { error } = schema.validate(req[property], { abortEarly: false });
  if (error) {
      const details = error.details.map(d => d.message).join('. ');
      return res.status(400).json({ message: `Invalid input: ${details}` });
  }
  next();
};

const validateCreateReservation = (req, res, next) => {
  const schema = req.userId ? baseReservationSchema : guestReservationSchema;
  
  const { error } = schema.validate(req.body, { abortEarly: false });
  if (error) {
      const details = error.details.map(d => d.message).join('. ');
      return res.status(400).json({ message: `Invalid input: ${details}` });
  }
  next();
};


const validateUpdateReservation = (req, res, next) => {
  const { error: paramsError } = Joi.object({ id: Joi.number().integer().positive().required() }).validate(req.params);
  if (paramsError) {
      return res.status(400).json({ message: `Invalid ID: ${paramsError.details.map(d => d.message).join('. ')}` });
  }

  const { error: bodyError } = updateReservationSchema.validate(req.body);
  if (bodyError) {
      return res.status(400).json({ message: `Invalid input: ${bodyError.details.map(d => d.message).join('. ')}` });
  }

  next();
};


module.exports = {
  validateGetAvailableCars: validate(getAvailableCarsSchema, 'query'),
  validateGetCarById: validate(getCarByIdSchema, 'params'),
  validateCreateReservation,
  validateGetUserReservations: validate(getUserReservationsSchema, 'query'),
  validateUpdateReservation
};