const mongoose = require('mongoose');

const RoleSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: [true, 'Role name is required'], 
    unique: true,
    trim: true,
    uppercase: true // Enforces uniform comparison (e.g. "ADMIN", "INVENTORY_MANAGER")
  },
  description: { 
    type: String, 
    trim: true,
    maxlength: [200, 'Description cannot exceed 200 characters']
  },
  permissions: [{ 
    type: String,
    trim: true
  }],
  isSystemRole: { 
    type: Boolean, 
    default: false // System roles (e.g., ADMIN) cannot be modified or deleted by users
  }
}, { 
  timestamps: true, 
});

// Create index on name for quick lookups
RoleSchema.index({ name: 1 });

module.exports = mongoose.model('Role', RoleSchema);