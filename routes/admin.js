const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/admin/categoryController')
const dashboardController = require('../controllers/admin/dashboardController')
const auctionController = require('../controllers/admin/auctionController')
const { checkJWT, isAdmin } = require('../controllers/authCheck')

router.get('/', dashboardController.getAdmin);

router.get('/category/create', categoryController.getFormCreate);

//----------------[ Auction ]-------------------
router.get('/auctions',checkJWT, isAdmin, auctionController.getAuction);
router.get('/auctions/update/:id',checkJWT, isAdmin, auctionController.getAuctionById);
router.post('/auctions/create',checkJWT, isAdmin, auctionController.createAuction);
router.patch('/auctions/update/:id',checkJWT, isAdmin, auctionController.updateAuction);
router.delete('/auctions/:id',checkJWT, isAdmin, auctionController.deleteAuction);

module.exports = router;