const express = require('express');
const router = express.Router();
const {createBackup,restoreBackup} = require('../controllers/admin.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');


router.post('/backup',authenticate,authorize('admin'),createBackup);
router.get('/restore/:folderName',authenticate,authorize('admin'),restoreBackup);

module.exports = router;
