const express = require('express')
const router = express.Router();
const { createPurchase, userPurchases, purchasesList } = require('../controllers/purchase.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware')

router.post('/', authenticate, authorize('user'), createPurchase);
router.get('/userPurchases', authenticate, authorize('user'), userPurchases);
router.get('/', authenticate, authorize('admin'), purchasesList);

module.exports = router;