const express = require('express');
const router = express.Router();
const orgController = require('../controllers/organization.controller');
const orgValidator = require('../validators/organization.validator');

const { protect } = require('../middleware/auth.middleware');
const { checkPermission } = require('../middleware/rbac.middleware');

// Routes mapped for Single-Tenant Access
router.route('/')
  .get(protect, checkPermission('read:organization'), orgController.getOrganizationProfile)
  .put(protect, checkPermission('update:organization'), orgValidator.validateUpdateOrganization, orgController.updateOrganizationProfile);

module.exports = router;