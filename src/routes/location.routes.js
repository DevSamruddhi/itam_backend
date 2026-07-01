const express = require('express');
const router = express.Router();
const locationController = require('../controllers/location.controller');
const locationValidator = require('../validators/location.validator');

const { protect } = require('../middleware/auth.middleware');
const { checkPermission } = require('../middleware/rbac.middleware');

router.route('/')
  .post(protect, checkPermission('create:locations'), locationValidator.validateCreateLocation, locationController.createLocation)
  .get(protect, checkPermission('read:locations'), locationController.getAllLocations);

router.route('/:id')
  .get(protect, checkPermission('read:locations'), locationValidator.validateLocationId, locationController.getLocationById)
  .put(protect, checkPermission('update:locations'), locationValidator.validateUpdateLocation, locationController.updateLocation)
  .delete(protect, checkPermission('delete:locations'), locationValidator.validateLocationId, locationController.deleteLocation);

module.exports = router;