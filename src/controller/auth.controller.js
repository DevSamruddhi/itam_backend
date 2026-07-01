const User = require('../models/User');
const Role = require('../models/Role');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { AppError } = require('../middleware/error.middleware');
const { ApiResponse, catchAsync } = require('../utils/apiResponse');

// Generate JSON Web Token
const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'fallback_secret_key', {
    expiresIn: process.env.JWT_EXPIRES_IN || '8h'
  });
};

// Register User
exports.register = catchAsync(async (req, res, next) => {
  const { name, email, password, roleId } = req.body;

  // Verify Role exists before assigning
  const assignedRole = await Role.findById(roleId);
  if (!assignedRole) {
    return next(new AppError('The specified role does not exist.', 400));
  }

  // Hash password before saving
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const newUser = await User.create({
    name,
    email: email.toLowerCase(),
    password: hashedPassword,
    role: roleId
  });

  // Exclude password from the API response
  newUser.password = undefined;

  const token = signToken(newUser._id);
  return ApiResponse.success(res, { user: newUser, token }, 'User registered successfully', 201);
});

// User Login
exports.login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;

  // Find user and include hidden password field explicitly
  const user = await User.findOne({ email: email.toLowerCase() }).select('+password').populate('role');
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return next(new AppError('Incorrect email or password.', 401));
  }

  if (!user.isActive) {
    return next(new AppError('Your account has been deactivated. Contact administration.', 403));
  }

  user.password = undefined;
  const token = signToken(user._id);
  
  return ApiResponse.success(res, { user, token }, 'Logged in successfully');
});

// Fetch current user details
exports.getMe = catchAsync(async (req, res, next) => {
  return ApiResponse.success(res, req.user, 'Current user profile fetched');
});