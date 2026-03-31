const express = require('express');
const router = express.Router();
const { createProduct, getProducts, getFarmerProducts, deleteProduct } = require('../controllers/productController');
const { verifyToken, authorizeRoles } = require('../middleware/auth');

router.post('/', verifyToken, authorizeRoles('farmer'), createProduct);
router.get('/', getProducts);
router.get('/farmer', verifyToken, authorizeRoles('farmer'), getFarmerProducts);
router.delete('/:id', verifyToken, authorizeRoles('farmer', 'admin'), deleteProduct);

module.exports = router;
