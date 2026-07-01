const mongoose = require('mongoose');

const OrganizationSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: [true, 'Organization name is required'], 
    trim: true,
    maxlength: [100, 'Organization name must be under 100 characters']
  },
  logo: { 
    type: String, // Stores URL / Filepath to logo image
    trim: true,
    default: ''
  },
  taxId: { 
    type: String, 
    trim: true,
    maxlength: [50, 'Tax Identification Number cannot exceed 50 characters']
  },
  address: { 
    type: String, 
    trim: true,
    maxlength: [200, 'Corporate address cannot exceed 200 characters']
  },
  contactEmail: { 
    type: String, 
    required: [true, 'Corporate contact email is required'],
    trim: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid corporate email address']
  }
}, { 
  timestamps: true,
  versionKey: false
});

module.exports = mongoose.model('Organization', OrganizationSchema);