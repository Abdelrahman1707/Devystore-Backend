const {getUsers, createUser, getProfile, updateProfile} = require('../controllers/user.controller')
const express = require('express');
const router = express.Router();
const {authenticate} = require('../middlewares/auth.middleware')
const {authorize} = require('../middlewares/role.middleware')


router.get('/profile', authenticate, getProfile);
router.patch('/profile', authenticate, updateProfile);
router.post('/createAdmin', authenticate, authorize('admin'), createUser('admin'))
router.post('/', createUser('user'));
router.get('/', getUsers);

module.exports = router;