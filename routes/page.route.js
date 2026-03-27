const express = require('express');
const router = express.Router();
const { getPageBySlug, getAllPages, updatePage, seedPages } = require('../controllers/page.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');

// Public route to fetch a page (e.g., 'about' or 'contact')
router.get('/:slug', getPageBySlug);

// Admin routes
router.get('/', authenticate, authorize('admin'), getAllPages);
router.post('/seed', authenticate, authorize('admin'), seedPages);
router.put('/:id', authenticate, authorize('admin'), updatePage);

module.exports = router;
