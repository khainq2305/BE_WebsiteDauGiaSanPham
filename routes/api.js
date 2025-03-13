const express = require('express');
const router = express.Router();

const authController = require ('../controllers/api/authController');
const {register }= require('../validate/register');

router.get('/users', authController.getAll);
router.post('/register',register, authController.createUser);
router.post('/login', authController.login);

module.exports = router;