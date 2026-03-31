const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  merchantId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  demandId: { type: mongoose.Schema.Types.ObjectId, ref: 'Demand' },
  status: { type: String, enum: ['pending', 'accepted', 'rejected', 'completed'], default: 'pending' },
  quantity: { type: Number, required: true },
  pricePerUnit: { type: Number, required: true },
  totalValue: { type: Number, required: true },
  deliveryDate: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
