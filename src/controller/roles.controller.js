const Role = require('../models/Role');
const User = require('../models/User'); // Used to check dependencies before deletion
const { AppError } = require('../middleware/error.middleware');
const { ApiResponse, catchAsync } = require('../utils/apiResponse');

// Create new role
exports.createRole = catchAsync(async (req, res, next) => {
  const { name, description, permissions } = req.body;

  const normalizedName = name.trim().toUpperCase();

  // Check for duplicates
  const existingRole = await Role.findOne({ name: normalizedName });
  if (existingRole) {
    return next(new AppError('A role with this name already exists.', 400));
  }

  const role = await Role.create({
    name: normalizedName,
    description,
    permissions: permissions || [],
    isSystemRole: false
  });

  return ApiResponse.success(res, role, 'Role created successfully', 201);
});

// Get all roles
exports.getAllRoles = catchAsync(async (req, res, next) => {
  const roles = await Role.find().lean();
  return ApiResponse.success(res, roles, 'Roles retrieved successfully');
});

// Get single role
exports.getRoleById = catchAsync(async (req, res, next) => {
  const role = await Role.findById(req.params.id).lean();
  if (!role) {
    return next(new AppError('The specified role could not be found.', 404));
  }
  return ApiResponse.success(res, role, 'Role details retrieved successfully');
});

// Update role details
exports.updateRole = catchAsync(async (req, res, next) => {
  const { name, description, permissions } = req.body;
  const roleId = req.params.id;

  const role = await Role.findById(roleId);
  if (!role) {
    return next(new AppError('Role not found.', 404));
  }

  // Safeguard: Protect core system configuration
  if (role.isSystemRole) {
    return next(new AppError('Protected System Roles cannot be modified.', 403));
  }

  if (name) {
    const normalizedName = name.trim().toUpperCase();
    // Verify name changes do not cause conflicts
    if (normalizedName !== role.name) {
      const nameConflict = await Role.findOne({ name: normalizedName });
      if (nameConflict) {
        return next(new AppError('Another role already has that name.', 400));
      }
      role.name = normalizedName;
    }
  }

  role.description = description !== undefined ? description : role.description;
  role.permissions = permissions !== undefined ? permissions : role.permissions;

  const updatedRole = await role.save();
  return ApiResponse.success(res, updatedRole, 'Role updated successfully');
});

// Delete role with safety checks
exports.deleteRole = catchAsync(async (req, res, next) => {
  const roleId = req.params.id;

  const role = await Role.findById(roleId);
  if (!role) {
    return next(new AppError('Role not found.', 404));
  }

  // Safeguard 1: Prevent system role deletion
  if (role.isSystemRole) {
    return next(new AppError('Protected System Roles cannot be deleted.', 403));
  }

  // Safeguard 2: Ensure no users are assigned to this role before deletion
  const usersWithRole = await User.countDocuments({ role: roleId });
  if (usersWithRole > 0) {
    return next(new AppError(`Cannot delete role. It is currently assigned to ${usersWithRole} user account(s).`, 400));
  }

  await role.deleteOne();
  return ApiResponse.success(res, null, 'Role deleted successfully', 200);
});