const { validationResult } = require('express-validator');
const { AppError } = require('./error.middleware');

/**
 * Validates request inputs from express-validator definitions
 */
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const errorMsg = errors.array().map(err => `${err.path}: ${err.msg}`).join(', ');
    return next(new AppError(errorMsg, 400));
  }
  next();
};

module.exports = validateRequest;