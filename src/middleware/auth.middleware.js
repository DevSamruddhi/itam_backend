const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Role = require('../models/Role');
const { AppError } = require('./error.middleware');
const { catchAsync } = require('../utils/apiResponse');

const protect = catchAsync(async (req, res, next) => {
  let token;
  
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return next(new AppError('You are not logged in. Please provide authorization credentials.', 401));
  }

  // Verify JWT signature
  const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret_key');

  // Check if user still exists in the database and populate their assigned role
  const currentUser = await User.findById(decoded.id).populate('role');
  if (!currentUser) {
    return next(new AppError('The user associated with this credentials token no longer exists.', 401));
  }

  if (!currentUser.isActive) {
    return next(new AppError('This user account has been deactivated.', 403));
  }

  // Attach user identity to request object
  req.user = currentUser;
  next();
});

module.exports = { protect };