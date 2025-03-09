const express = require('express');
const router = express.Router();
// const upload = require('../config/upload');
// const CategoryController = require('../controllers/api/categoryController');
// const ProductController = require('../controllers/api/productController');
// const UserController = require('../controllers/api/userController');
// const AuthController = require('../controllers/client/authController');
// const statisticController = require('../controllers/admin/statisticController');



// router.post('/register', upload.single('images'),AuthController.register);
// router.post('/login', AuthController.login);
// router.post('/register', AuthController.register);


// router.get('/categories', CategoryController.getAll);
// router.get('/categories/:id', CategoryController.detail);
// router.post('/categories', upload.single('images'), CategoryController.create );
// router.put('/categories/:id', upload.single('images'), CategoryController.update );
// // router.patch('/categories:/id', CategoryController.update );
// router.delete('/categories/:id', CategoryController.delete );

//get("Đường dẫn", "Callbacks function");
//posr("Đường dẫn", "Upload file hoặc callback function" ,"callback function")

// router.get('/cart', cartController.Cart);
// router.post('/add-to-cart', cartController.addToCart);
// router.post('/cart/remove/:id', cartController.removeFromCart);

// router.get('/search', productController.searchProducts );

// router.post('/register', upload.single('avatar'), authController.register);
// router.post('/login', authController.login);

// router.post('/subscribe', subscribe.subscribe);


// router.get('/products', ProductController.getAll );
// router.get('/products/:id',ProductController.detail );
// router.post('/products',upload.single('images'), ProductController.create);
// router.put('/products/:id',upload.single('image'), ProductController.update);
// router.delete('/products/:id', ProductController.delete);
// router.patch('/products/:id', ProductController.update);

// router.get('/user', UserController.getAll );
// router.get('/user/:id', upload.single('image') ,UserController.detail );
// router.post('/user', UserController.create);
// router.put('/user/:id', UserController.update);
// router.delete('/user/:id', UserController.delete);
// router.patch('/user/:id', UserController.update);

// router.get('/comments',commentsControllers.getAll );
// router.get('/comments/:id',commentsControllers.detail );
// router.post('/comments', commentsControllers.create);
// router.put('/comments/:id', commentsControllers.update);
// router.delete('/comments/:id', commentsControllers.delete);
// router.patch('/comments/:id', commentsControllers.update);


// router.get('/order',orderControllers.getAll );
// router.get('/order/:id',orderControllers.detail );
// router.post('/order',orderControllers.create);
// router.put('/order/:id', orderControllers.update);
// router.delete('/order/:id', orderControllers.delete);
// router.patch('/order/:id', orderControllers.update);

// router.get('/order-statistics', statisticController.getOrderStatistics);


module.exports = router;