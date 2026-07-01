// routes/auth.routes.js
const express = require('express');
const { body } = require('express-validator');
const router = express.Router();

const authController = require('../controllers/auth.controller');
const validateRequest = require('../middleware/validate.middleware');
const { protect } = require('../middleware/auth.middleware');

router.post('/register', [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Provide a valid email address'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  body('roleId').isMongoId().withMessage('Valid Role MongoDB ID required'),
  validateRequest
], authController.register);

router.post('/login', [
  body('email').isEmail().withMessage('Provide a valid email address'),
  body('password').notEmpty().withMessage('Password must be provided'),
  validateRequest
], authController.login);

router.get('/me', protect, authController.getMe);

module.exports = router;