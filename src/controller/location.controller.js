const Location = require('../models/Location');
const InventoryMaster = require('../models/InventoryMaster'); // Import to check stockroom dependencies
const { AppError } = require('../middleware/error.middleware');
const { ApiResponse, catchAsync } = require('../utils/apiResponse');

// Create location
exports.createLocation = catchAsync(async (req, res, next) => {
  const { name, address, city, state, country, postalCode } = req.body;

  const normalizedName = name.trim();

  // Validate duplicate name
  const existingLocation = await Location.findOne({ name: { $regex: `^${normalizedName}$`, $options: 'i' } });
  if (existingLocation) {
    return next(new AppError('A location with this name already exists.', 400));
  }

  const location = await Location.create({
    name: normalizedName,
    address,
    city,
    state,
    country,
    postalCode
  });

  return ApiResponse.success(res, location, 'Location registered successfully', 201);
});

// Get all locations
exports.getAllLocations = catchAsync(async (req, res, next) => {
  const locations = await Location.find().lean();
  return ApiResponse.success(res, locations, 'Locations retrieved successfully');
});

// Get single location
exports.getLocationById = catchAsync(async (req, res, next) => {
  const location = await Location.findById(req.params.id).lean();
  if (!location) {
    return next(new AppError('The specified location does not exist.', 404));
  }
  return ApiResponse.success(res, location, 'Location details retrieved successfully');
});

// Update location details
exports.updateLocation = catchAsync(async (req, res, next) => {
  const { name, address, city, state, country, postalCode } = req.body;
  const locationId = req.params.id;

  const location = await Location.findById(locationId);
  if (!location) {
    return next(new AppError('Location not found.', 404));
  }

  if (name) {
    const normalizedName = name.trim();
    if (normalizedName.toLowerCase() !== location.name.toLowerCase()) {
      const nameConflict = await Location.findOne({ name: { $regex: `^${normalizedName}$`, $options: 'i' } });
      if (nameConflict) {
        return next(new AppError('Another location already shares this name.', 400));
      }
      location.name = normalizedName;
    }
  }

  location.address = address !== undefined ? address : location.address;
  location.city = city !== undefined ? city : location.city;
  location.state = state !== undefined ? state : location.state;
  location.country = country !== undefined ? country : location.country;
  location.postalCode = postalCode !== undefined ? postalCode : location.postalCode;

  const updatedLocation = await location.save();
  return ApiResponse.success(res, updatedLocation, 'Location parameters updated successfully');
});

// Delete location with dynamic dependency checking
exports.deleteLocation = catchAsync(async (req, res, next) => {
  const locationId = req.params.id;

  const location = await Location.findById(locationId);
  if (!location) {
    return next(new AppError('Location not found.', 404));
  }

  // Safeguard: Do not allow deletion of a location if an Inventory stockroom is associated with it
  const dependentStockrooms = await InventoryMaster.countDocuments({ location: locationId });
  if (dependentStockrooms > 0) {
    return next(new AppError(
      `Cannot delete location. It has ${dependentStockrooms} active inventory stockroom(s) assigned to it.`, 
      400
    ));
  }

  await location.deleteOne();
  return ApiResponse.success(res, null, 'Location deleted successfully', 200);
});