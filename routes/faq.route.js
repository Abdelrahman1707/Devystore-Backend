const express = require('express');
const router = express.Router();
const { getFAQs, getAllFAQs, createFAQ, updateFAQ, deleteFAQ, seedFAQs } = require('../controllers/faq.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');

// Public
router.get('/', getFAQs);

// Admin
router.get('/all', authenticate, authorize('admin'), getAllFAQs);
router.post('/', authenticate, authorize('admin'), createFAQ);
router.post('/seed', authenticate, authorize('admin'), seedFAQs);
router.put('/:id', authenticate, authorize('admin'), updateFAQ);
router.delete('/:id', authenticate, authorize('admin'), deleteFAQ);

module.exports = router;
