const express = require('express');
const router = express.Router();

const authController = require ('../controllers/api/authController');
const { register }= require('../validate/register');
const {authenticate} = require('../validate/auth')

router.get('/users', authenticate, authController.getAll);
router.post('/register',register, authController.createUser);
router.post('/login', authController.login);

module.exports = router;