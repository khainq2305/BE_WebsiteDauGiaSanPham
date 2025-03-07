const express = require('express');
const router = express.Router();
const categoryController = require('../../controllers/admin/categoryController')

router.get('/category/create', categoryController.getFormCreate)

module.exports = router;