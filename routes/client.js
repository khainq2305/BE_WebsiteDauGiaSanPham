const express = require('express');
const router = express.Router();
const homeController = require('../controllers/client/homeController')
const AuthController = require('../controllers/client/authController');

router.get('/', homeController.getHome)
router.post('/login', AuthController.login);
// router.post('/register', AuthController.register);

module.exports = router;