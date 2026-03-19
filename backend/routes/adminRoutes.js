const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { protect } = require('../middleware/auth');

// Public Login
router.post('/login', adminController.login);

// Protected Stats
router.get('/stats', protect, adminController.getStats);

// Protected Inventory
router.post('/products', protect, adminController.createProduct);
router.delete('/products/:id', protect, adminController.deleteProduct);
router.get('/products/:id', protect, adminController.getProductById);
router.put('/products/:id', protect, adminController.updateProduct);

// Protected Orders
router.get('/orders', protect, adminController.getOrders);
router.get('/orders/:id', protect, adminController.getOrderDetails);
router.put('/orders/:id/status', protect, adminController.updateOrderStatus);

module.exports = router;