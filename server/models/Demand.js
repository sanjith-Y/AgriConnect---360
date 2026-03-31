const mongoose = require('mongoose');

const demandSchema = new mongoose.Schema({
  merchantId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  product: { type: String, required: true },
  quantity: { type: Number, required: true },
  budget: { type: Number, required: true },
  requiredDate: { type: Date },
  location: { type: String, required: true },
  status: { type: String, enum: ['open', 'fulfilled', 'cancelled'], default: 'open' }
}, { timestamps: true });

module.exports = mongoose.model('Demand', demandSchema);
