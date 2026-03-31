const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true, unique: true },
  role: { type: String, enum: ['farmer', 'merchant', 'admin'], default: 'farmer' },
  location: { type: String, required: true },
  password: { type: String, required: true },
  // Farmer specific
  farmSize: { type: Number },
  farmingType: { type: String },
  // Merchant specific
  businessName: { type: String },
  businessType: { type: String }, // Retailer / Exporter
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
