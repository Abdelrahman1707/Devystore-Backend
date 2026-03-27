const express = require('express');
const router = express.Router();
const orderController = require('../controllers/order.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');

router.post('/create', authenticate, orderController.createOrder);
router.get('/my-orders', authenticate, orderController.getUserOrders);

// Admin routes
router.get('/all-orders', authenticate, authorize('admin'), orderController.getAllOrders);
router.patch('/status/:orderId', authenticate, authorize('admin'), orderController.updateOrderStatus);
router.post('/cancel/:orderId', authenticate, orderController.cancelOrder);

module.exports = router;
