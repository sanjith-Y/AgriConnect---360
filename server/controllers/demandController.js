const Demand = require('../models/Demand');

const createDemand = async (req, res) => {
  try {
    const demand = new Demand({
      ...req.body,
      merchantId: req.user.id
    });
    await demand.save();
    res.status(201).json(demand);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getDemands = async (req, res) => {
  try {
    const demands = await Demand.find().populate('merchantId', 'name phone location');
    res.json(demands);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getMerchantDemands = async (req, res) => {
  try {
    const demands = await Demand.find({ merchantId: req.user.id });
    res.json(demands);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createDemand, getDemands, getMerchantDemands };
