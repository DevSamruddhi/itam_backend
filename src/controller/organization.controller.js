const Organization = require('../models/Organization');
const { ApiResponse, catchAsync } = require('../utils/apiResponse');

// Fetch the single Organization Profile (Enforces Single-Tenancy)
exports.getOrganizationProfile = catchAsync(async (req, res, next) => {
  let org = await Organization.findOne();
  
  // If no record is found, auto-generate a placeholder to guarantee data persistence
  if (!org) {
    org = await Organization.create({
      name: 'Default Enterprise Organization',
      contactEmail: 'admin@enterprise-organization.com',
      address: 'Corporate Headquarters Address',
      taxId: 'TAX-00000000'
    });
  }

  return ApiResponse.success(res, org, 'Organization details retrieved successfully');
});

// Update the single Organization Profile
exports.updateOrganizationProfile = catchAsync(async (req, res, next) => {
  const { name, logo, taxId, address, contactEmail } = req.body;
  
  let org = await Organization.findOne();

  if (!org) {
    // If it does not exist, create it
    org = new Organization({ name, logo, taxId, address, contactEmail });
  } else {
    // Update the existing profile properties
    org.name = name !== undefined ? name : org.name;
    org.logo = logo !== undefined ? logo : org.logo;
    org.taxId = taxId !== undefined ? taxId : org.taxId;
    org.address = address !== undefined ? address : org.address;
    org.contactEmail = contactEmail !== undefined ? contactEmail.toLowerCase() : org.contactEmail;
  }

  const updatedOrg = await org.save();
  return ApiResponse.success(res, updatedOrg, 'Organization profile successfully updated');
});