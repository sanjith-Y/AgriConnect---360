const Order = require('../models/Order');

const createOrder = async (req, res) => {
  try {
    const order = new Order({
      ...req.body,
      merchantId: req.user.id
    });
    await order.save();
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getFarmerOrders = async (req, res) => {
  try {
    const orders = await Order.find({ farmerId: req.user.id }).populate('merchantId', 'name phone location').populate('productId');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getMerchantOrders = async (req, res) => {
  try {
    const orders = await Order.find({ merchantId: req.user.id }).populate('farmerId', 'name phone location').populate('productId');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(id, { status }, { new: true });
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createOrder, getFarmerOrders, getMerchantOrders, updateOrderStatus };
