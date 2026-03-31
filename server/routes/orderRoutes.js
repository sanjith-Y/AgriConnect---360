const express = require('express');
const router = express.Router();
const { createOrder, getFarmerOrders, getMerchantOrders, updateOrderStatus } = require('../controllers/orderController');
const { verifyToken, authorizeRoles } = require('../middleware/auth');

router.post('/', verifyToken, authorizeRoles('merchant'), createOrder);
router.get('/farmer', verifyToken, authorizeRoles('farmer'), getFarmerOrders);
router.get('/merchant', verifyToken, authorizeRoles('merchant'), getMerchantOrders);
router.patch('/:id/status', verifyToken, updateOrderStatus);

module.exports = router;
