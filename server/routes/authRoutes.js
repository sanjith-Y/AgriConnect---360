const express = require('express');
const router = express.Router();
const { login, register, demoLogin } = require('../controllers/authController');

router.post('/login', login);
router.post('/register', register);
router.post('/demo', demoLogin);

module.exports = router;
