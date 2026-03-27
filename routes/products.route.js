const express = require('express');
const router = express.Router();
const{getAllProducts,getProductBySlug,addProduct,getPaginatedProducts,getRelatedProducts,updateProduct,deleteProduct} = require('../controllers/products.controller');
const {upload} = require('../middlewares/upload.middleware')
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware')
const paginationMiddleware = require('../middlewares/pagination.middleware');
const Product = require('../models/products.model');

router.get('/',getAllProducts);
router.get('/paginated', paginationMiddleware(Product), getPaginatedProducts);
router.get('/related/:slug',getRelatedProducts);
router.get('/:slug',getProductBySlug);
router.post('/', authenticate, authorize('admin'), upload.single('img'), addProduct);
router.patch('/:id', authenticate, authorize('admin'), upload.single('img'), updateProduct);
router.delete('/:id', authenticate, authorize('admin'), deleteProduct);

module.exports = router;

