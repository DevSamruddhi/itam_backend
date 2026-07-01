const mongoose = require('mongoose');

const LocationSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: [true, 'Location name is required'], 
    unique: true,
    trim: true,
    maxlength: [100, 'Location name cannot exceed 100 characters']
  },
  address: { 
    type: String, 
    required: [true, 'Street address is required'],
    trim: true,
    maxlength: [200, 'Address cannot exceed 200 characters']
  },
  city: { 
    type: String, 
    required: [true, 'City is required'],
    trim: true,
    maxlength: [100, 'City name cannot exceed 100 characters']
  },
  state: { 
    type: String, 
    trim: true,
    maxlength: [100, 'State/Region name cannot exceed 100 characters']
  },
  country: { 
    type: String, 
    required: [true, 'Country is required'],
    trim: true,
    maxlength: [100, 'Country name cannot exceed 100 characters']
  },
  postalCode: { 
    type: String, 
    trim: true,
    maxlength: [20, 'Postal code cannot exceed 20 characters']
  }
}, { 
  timestamps: true,
});

// Indexes for optimized searching and deduplication
LocationSchema.index({ name: 1 });
LocationSchema.index({ city: 1, country: 1 });

module.exports = mongoose.model('Location', LocationSchema);