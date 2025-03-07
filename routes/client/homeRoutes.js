const express = require('express');
const router = express.Router();
const homeController = require('../../controllers/client/homeController')

router.get('/', homeController.getHome)

module.exports = router;