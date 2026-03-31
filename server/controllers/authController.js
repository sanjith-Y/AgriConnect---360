const User = require('../models/User');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const login = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ message: 'System database is currently offline. Please use Demo Access for instant portal exploration.' });
  }
  const { phone, password } = req.body;
  try {
    const user = await User.findOne({ phone });
    if (!user) return res.status(404).json({ message: 'User not found' });
    
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });
    
    const token = jwt.sign(
      { id: user._id, role: user.role, name: user.name }, 
      process.env.JWT_SECRET || 'agriconnect_secret', 
      { expiresIn: '30d' }
    );

    res.json({ token, user: { id: user._id, name: user.name, role: user.role, phone: user.phone, location: user.location } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const register = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
     return res.status(503).json({ message: 'Primary database node is currently offline. Please utilize high-speed Demo Access to evaluate the dashboard.' });
  }
  const { name, phone, password, role, location, farmSize, farmingType, businessName, businessType } = req.body;
  try {
    const existing = await User.findOne({ phone });
    if (existing) return res.status(400).json({ message: 'Phone number already registered' });
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ 
      name, phone, password: hashedPassword, role, location, 
      farmSize, farmingType, businessName, businessType 
    });
    
    await user.save();
    
    const token = jwt.sign(
      { id: user._id, role: user.role, name: user.name }, 
      process.env.JWT_SECRET || 'agriconnect_secret', 
      { expiresIn: '30d' }
    );
    
    res.status(201).json({ token, user: { id: user._id, name: user.name, role: user.role, phone: user.phone, location: user.location } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const demoLogin = async (req, res) => {
  const { role } = req.body;
  const demoRole = role || 'farmer';
  const demoPhone = `demo_${demoRole}_${Math.floor(Math.random() * 1000)}`;
  const demoName = `Demo ${demoRole.charAt(0).toUpperCase() + demoRole.slice(1)}`;
  
  try {
    // Attempt real account creation if DB is active
    const hashedPassword = await bcrypt.hash('demo123', 10);
    const user = new User({ 
      name: demoName, phone: demoPhone, password: hashedPassword, role: demoRole, location: 'Demo Region',
    });
    
    let finalUser = { 
      id: new mongoose.Types.ObjectId(), // Fresh mock ID
      name: demoName, role: demoRole, phone: demoPhone, location: 'Demo Region' 
    };

    // ONLY attempt save if DB is connected (readyState 1)
    if (mongoose.connection.readyState === 1) {
      try {
        await user.save();
        finalUser = { id: user._id, name: user.name, role: user.role, phone: user.phone, location: user.location };
      } catch (dbErr) {
        console.warn('⚠️ Demo DB save skipped:', dbErr.message);
      }
    } else {
       console.log('ℹ️ Stateless demo mode active (No DB connection)');
    }
    
    // Sign the token anyway (even if it's a mock ID)
    const token = jwt.sign(
      { id: finalUser.id || finalUser._id, role: finalUser.role, name: finalUser.name }, 
      process.env.JWT_SECRET || 'agriconnect_secret', 
      { expiresIn: '30d' }
    );
    
    res.status(201).json({ token, user: finalUser });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { login, register, demoLogin };
