const userModel = require('../../models/userModel');
const { Op } = require("sequelize");
const bcrypt = require('bcryptjs');
const jwt = require("jsonwebtoken");

exports.getAll = async (req, res, next) => {
    const data = await userModel.findAll();
    res.json(data);
}

exports.createUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: 'Vui lòng nhập email và mật khẩu' });
        }

        const user = await userModel.findOne({ where: { email } });

        if (user) {
            return res.status(400).json({ message: 'Email đã tồn tại' });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        await userModel.create({
            name: "",
            email,
            password: hashedPassword,
            phone: ""
        });

        res.json({ message: 'Tạo tài khoản thành công' });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Lỗi server', error });
    }
};


exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Vui lòng nhập email và mật khẩu" });
        }

        const user = await userModel.findOne({ where: { email } });

        console.log("User tìm thấy:", user); 

        if (!user) {
            return res.status(400).json({ message: "Email không tồn tại" });
        }

        const isMatch = await bcrypt.compare(password.toString(), user.password); 

        if (!isMatch) {
            return res.status(400).json({ message: "Mật khẩu không khớp" });
        }

        const payload = {
            email: user.email,
            typeUser: user.typeUser
        };

        const token = jwt.sign(payload, "FptPolyTechnic", { expiresIn: "1h" });

        return res.status(200).json({ message: "Đăng nhập thành công", token });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Lỗi server", error });
    }
};

