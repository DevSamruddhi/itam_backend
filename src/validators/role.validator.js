const { body, param } = require('express-validator');
const validateRequest = require('../middleware/validate.middleware');

exports.validateCreateRole = [
  body('name')
    .trim()
    .notEmpty().withMessage('Role name cannot be empty')
    .isLength({ min: 2, max: 30 }).withMessage('Role name must be between 2 and 30 characters long'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 200 }).withMessage('Description must not exceed 200 characters'),
  body('permissions')
    .optional()
    .isArray().withMessage('Permissions must be formatted as an array of strings'),
  body('permissions.*')
    .optional()
    .isString().trim().notEmpty().withMessage('Individual permission elements must be valid text'),
  validateRequest
];

exports.validateUpdateRole = [
  param('id')
    .isMongoId().withMessage('Invalid Role identifier format'),
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 30 }).withMessage('Role name must be between 2 and 30 characters long'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 200 }).withMessage('Description must not exceed 200 characters'),
  body('permissions')
    .optional()
    .isArray().withMessage('Permissions must be formatted as an array of strings'),
  validateRequest
];

exports.validateRoleId = [
  param('id')
    .isMongoId().withMessage('Invalid Role identifier format'),
  validateRequest
];