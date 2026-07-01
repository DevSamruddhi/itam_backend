const { body } = require('express-validator');
const validateRequest = require('../middleware/validate.middleware');

exports.validateUpdateOrganization = [
  body('name')
    .optional()
    .trim()
    .notEmpty().withMessage('Organization name cannot be empty')
    .isLength({ max: 100 }).withMessage('Organization name must be under 100 characters'),
  body('logo')
    .optional()
    .trim()
    .isString().withMessage('Logo reference must be a valid file path or string URL'),
  body('taxId')
    .optional()
    .trim()
    .isLength({ max: 50 }).withMessage('Tax Identification Number cannot exceed 50 characters'),
  body('address')
    .optional()
    .trim()
    .isLength({ max: 200 }).withMessage('Corporate address cannot exceed 200 characters'),
  body('contactEmail')
    .optional()
    .trim()
    .isEmail().withMessage('Please provide a valid corporate email address')
    .normalizeEmail(),
  validateRequest
];