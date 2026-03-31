const express = require('express');
const router = express.Router();
const { createDemand, getDemands, getMerchantDemands } = require('../controllers/demandController');
const { verifyToken, authorizeRoles } = require('../middleware/auth');

router.post('/', verifyToken, authorizeRoles('merchant'), createDemand);
router.get('/', getDemands);
router.get('/merchant', verifyToken, authorizeRoles('merchant'), getMerchantDemands);

module.exports = router;
