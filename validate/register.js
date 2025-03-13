const lad = require('lodash');
const validator = require('validator');
const { User } = require('../models/userModel');


exports.register = async (req, res, next) => {
    let errors = {};
    const email = lad.get(req.body, "email", "");
    const password = lad.get(req.body, "password", "");

    if (validator.isEmpty(email))
        errors.email = "Phải nhập Email";

    if (Object.keys(errors).length > 0) {
        return res.status(400).json(errors);
    }
    if (validator.isEmpty(password)) {
        errors.password = "Mật khẩu không được để trống";
    }

    return next();
};


