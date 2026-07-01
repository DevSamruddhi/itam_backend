const { body, param } = require('express-validator');
const validateRequest = require('../middleware/validate.middleware');

exports.validateCreateLocation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Location name is required')
    .isLength({ max: 100 }).withMessage('Location name must be under 100 characters'),
  body('address')
    .trim()
    .notEmpty().withMessage('Street address is required')
    .isLength({ max: 200 }).withMessage('Address details must be under 200 characters'),
  body('city')
    .trim()
    .notEmpty().withMessage('City name is required')
    .isLength({ max: 100 }).withMessage('City name must be under 100 characters'),
  body('state')
    .optional()
    .trim()
    .isLength({ max: 100 }).withMessage('State/Region must be under 100 characters'),
  body('country')
    .trim()
    .notEmpty().withMessage('Country is required')
    .isLength({ max: 100 }).withMessage('Country name must be under 100 characters'),
  body('postalCode')
    .optional()
    .trim()
    .isLength({ max: 200 }).withMessage('Postal code must be under 20 characters'),
  validateRequest
];

exports.validateUpdateLocation = [
  param('id')
    .isMongoId().withMessage('Invalid Location reference format'),
  body('name')
    .optional()
    .trim()
    .isLength({ max: 100 }).withMessage('Location name must be under 100 characters'),
  body('address')
    .optional()
    .trim()
    .isLength({ max: 200 }).withMessage('Address details must be under 200 characters'),
  body('city')
    .optional()
    .trim()
    .isLength({ max: 100 }).withMessage('City name must be under 100 characters'),
  body('state')
    .optional()
    .trim()
    .isLength({ max: 100 }).withMessage('State/Region must be under 100 characters'),
  body('country')
    .optional()
    .trim()
    .isLength({ max: 100 }).withMessage('Country name must be under 100 characters'),
  body('postalCode')
    .optional()
    .trim()
    .isLength({ max: 20 }).withMessage('Postal code must be under 20 characters'),
  validateRequest
];

exports.validateLocationId = [
  param('id')
    .isMongoId().withMessage('Invalid Location reference format'),
  validateRequest
];