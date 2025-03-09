const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/admin/categoryController')
const dashboardController = require('../controllers/admin/dashboardController')

router.get('/', dashboardController.getAdmin);

router.get('/category/create', categoryController.getFormCreate);

module.exports = router;