/**
 * Custom Error Class to handle operational errors in the application
 */
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true; // Flag to identify expected operational errors vs system bugs
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Global Express Error Handler Middleware
 */
const globalErrorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  
  const response = {
    success: false,
    message: err.message || 'Internal Server Error',
  };

  // Only expose stack traces in development environment
  if (process.env.NODE_ENV === 'development') {
    response.stack = err.stack;
  }

  // Mongoose duplicate key error handler
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    response.message = `Duplicate field value entered for: ${field}. Please use another value.`;
    err.statusCode = 400;
  }

  // Mongoose validation error handler
  if (err.name === 'ValidationError') {
    response.message = Object.values(err.errors).map(val => val.message).join(', ');
    err.statusCode = 400;
  }

  // JWT error handler
  if (err.name === 'JsonWebTokenError') {
    response.message = 'Invalid secure token. Please log in again.';
    err.statusCode = 401;
  }

  res.status(err.statusCode).json(response);
};

module.exports = {
  AppError,
  globalErrorHandler
};