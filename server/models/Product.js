const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  cropName: { type: String, required: true },
  quantity: { type: Number, required: true }, // in kg/tonnes
  price: { type: Number, required: true }, // per kg/ton
  harvestDate: { type: Date },
  quality: { type: String, enum: ['high', 'medium', 'low'], default: 'medium' },
  location: { type: String, required: true },
  images: [{ type: String }], // Cloudinary URLs
  status: { type: String, enum: ['available', 'sold', 'archived'], default: 'available' }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
