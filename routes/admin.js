const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/admin/categoryController')
const dashboardController = require('../controllers/admin/dashboardController')
const auctionController = require('../controllers/admin/auctionController')
const userController = require('../controllers/admin/userController');
const { checkJWT, isAdmin } = require('../controllers/authCheck')

router.get('/', dashboardController.getAdmin);

router.get('/category/create', categoryController.getFormCreate);

//----------------[ Auction ]-------------------
router.get('/auctions',checkJWT, isAdmin, auctionController.getAuction);
router.get('/auctions/update/:id',checkJWT, isAdmin, auctionController.getAuctionById);
router.post('/auctions/create',checkJWT, isAdmin, auctionController.createAuction);
router.patch('/auctions/update/:id',checkJWT, isAdmin, auctionController.updateAuction);
router.delete('/auctions/:id',checkJWT, isAdmin, auctionController.deleteAuction);

router.get('/users',checkJWT, isAdmin, userController.getUserList);
router.get('/users/update/:id',checkJWT, isAdmin, userController.getUserDetail);
router.put('/users/update/:id',checkJWT, isAdmin, userController.getUserEdit);
router.delete('/users/:id',checkJWT, isAdmin, userController.getUserDelete);

module.exports = router;