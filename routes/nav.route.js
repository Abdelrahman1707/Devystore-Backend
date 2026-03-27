const express = require('express');
const router = express.Router();
const { getNavItems, getAllNavItems, createNavItem, updateNavItem, deleteNavItem, updateNavOrder, seedNavItems } = require('../controllers/nav.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');

// Public
router.get('/', getNavItems);

// Admin
router.get('/all', authenticate, authorize('admin'), getAllNavItems);
router.post('/', authenticate, authorize('admin'), createNavItem);
router.post('/seed', authenticate, authorize('admin'), seedNavItems);
router.put('/order', authenticate, authorize('admin'), updateNavOrder);
router.put('/:id', authenticate, authorize('admin'), updateNavItem);
router.delete('/:id', authenticate, authorize('admin'), deleteNavItem);

module.exports = router;
