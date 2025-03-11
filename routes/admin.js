const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/admin/categoryController')
const dashboardController = require('../controllers/admin/dashboardController')
const auctionController = require('../controllers/admin/auctionController')

router.get('/', dashboardController.getAdmin);

router.get('/category/create', categoryController.getFormCreate);

//----------------[ Auction ]-------------------
router.get('/auctions', auctionController.getAuction);
router.get('/auctions/update/:id', auctionController.getAuctionById);
router.post('/auctions/create', auctionController.createAuction);
router.patch('/auctions/update/:id', auctionController.updateAuction);
router.delete('/auctions/:id', auctionController.deleteAuction);

module.exports = router;