const express = require('express');
const router = express.Router();
const roleController = require('../controllers/role.controller');
const roleValidator = require('../validators/role.validator');

// Authentication & RBAC placeholders are fully supported
const { protect } = require('../middleware/auth.middleware');
const { checkPermission } = require('../middleware/rbac.middleware');

// Routes mapped to controllers with validation pipelines applied
router.route('/')
  .post(protect, checkPermission('create:roles'), roleValidator.validateCreateRole, roleController.createRole)
  .get(protect, checkPermission('read:roles'), roleController.getAllRoles);

router.route('/:id')
  .get(protect, checkPermission('read:roles'), roleValidator.validateRoleId, roleController.getRoleById)
  .put(protect, checkPermission('update:roles'), roleValidator.validateUpdateRole, roleController.updateRole)
  .delete(protect, checkPermission('delete:roles'), roleValidator.validateRoleId, roleController.deleteRole);

module.exports = router;
