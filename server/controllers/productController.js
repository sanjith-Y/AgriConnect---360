const Product = require('../models/Product');

const createProduct = async (req, res) => {
  try {
    const product = new Product({
      ...req.body,
      farmerId: req.user.id
    });
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getProducts = async (req, res) => {
  try {
    const products = await Product.find().populate('farmerId', 'name phone location');
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getFarmerProducts = async (req, res) => {
  try {
    const products = await Product.find({ farmerId: req.user.id });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    await Product.findByIdAndDelete(id);
    res.json({ message: 'Product removed' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createProduct, getProducts, getFarmerProducts, deleteProduct };
