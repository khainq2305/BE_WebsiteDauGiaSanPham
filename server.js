require('dotenv').config();

const express = require('express');
const app = express(); 
app.use(express.json());
const path = require('path');
const expressLayouts = require('express-ejs-layouts');
const multer = require('multer');
const methodOverride = require('method-override');
const session = require("express-session");
const flash = require('express-flash');
app.use(methodOverride('_method'));
app.use(express.urlencoded({ extended: true })); 

const { Sequelize, Op } = require('sequelize');
// const ProductModel = require('./models/ProductModel');

// const cookieParser = require("cookie-parser");
// app.use(cookieParser());

// const moment = require("moment"); // đỏi định dạng ngày giờ
// app.locals.moment = moment;

app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, 'public')))
app.use(expressLayouts);

// hiển thị thông báo
// app.use(flash());
// app.use((req, res, next) => {
//    console.log(req.session);
//    res.locals.success = req.flash('success');
//    res.locals.error = req.flash('error');
//    next();
// });

// định dạng tiền tệ
// app.locals.formatCurrency = (value) => {
//    return new Intl.NumberFormat('vi-VN', {
//       style: 'currency',
//       currency: 'vnd'
//    }).format(value);
// };

// kết nối khóa ngoại
// require('./models/Associations');


// xử lí file lưu ảnh
// const storageProduct = multer.diskStorage({
//    destination: (req, file, cb) => {
//       cb(null, "public/assets/uploads/Products");
//    },
//    filename: (req, file, cb) => {
//       cb(null, Date.now() + "-" + file.originalname);
//    }
// });

// const fileImage = (req, file, cb) => {
//    const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
//    if (allowedTypes.includes(file.mimetype)) {
//       cb(null, true);
//    } else {
//       cb(new Error("Chỉ cho phép định dạng JPG, JPEG, PNG"), false);
//    }
// };

// const uploadProduct = multer({
//    storage: storageProduct,
//    fileFilter: fileImage,
//    limits: { fileSize: 5 * 1024 * 1024 }
// });

// module.exports = { uploadProduct };

// Client
const clientRoute = require('./routes/client');
app.use("/", clientRoute);

// Admin
const adminRoute = require('./routes/admin');
app.use("/admin", adminRoute);

//Api
const apiRoute = require("./routes/api");
app.use("/api", apiRoute);

const port = 3030;
app.listen(port, () => {
   console.log(`http://localhost:${port}`);
});

