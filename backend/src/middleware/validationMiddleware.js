const {
  getAvailableCarsSchema,
  idParamSchema,
  guestReservationSchema,
  loggedInUserReservationSchema,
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
  const localUser = req.user;
  const isGuest = !localUser;

  const schema = isGuest ? guestReservationSchema : loggedInUserReservationSchema;

    console.log('validateCreateReservation — localUser present?', !!localUser);


    const { error } = schema.validate(req.body, { abortEarly: false, allowUnknown: false });

    if (error) {
        const errorMessages = error.details.map(detail => detail.message.replace(/['"]/g, '')).join('. ');
        return res.status(400).json({ message: `Invalid input: ${errorMessages}` });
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
  validateGetCarById: validate(idParamSchema, 'params'),
  validateCreateReservation,
  validateGetUserReservations: validate(getUserReservationsSchema, 'query'),
  validateUpdateReservationParams: validate(idParamSchema, 'params'),
  validateUpdateReservationBody: validate(updateReservationSchema, 'body')
};