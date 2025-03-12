const jwt = require("jsonwebtoken");
const usersModel = require("../../models/userModel");
const AddressModel = require("../../models/addressModel");
const { AuctionModel, ProductModel, CategoryModel, ImageModel } = require('../../models/associationsModel');

const JWT_SECRET = process.env.JWT_SECRET || "your_secret_key";

exports.getUserList = async (req, res, next) => {
    try {
        const users = await usersModel.findAll({
            include: [
                {
                    model: AddressModel,
                    as: 'address',
                    attributes: ['userId', 'street', 'wardId', 'districtId', 'provinceId', 'fullAddress', 'status']
                }
            ]
        });

        return res.status(200).json({ data: users });
    } catch (error) {
        console.error("Lỗi server:", error);
        return res.status(500).json({ message: "Lỗi server, vui lòng thử lại sau!" });
    }
}

exports.getUserDetail = async (req, res, next) => {
    try {
        const userId = req.params.id;
        const users = await usersModel.findByPk(userId, {
            include: [
                {
                    model: AddressModel,
                    as: 'address',
                    attributes: ['userId', 'street', 'wardId', 'districtId', 'provinceId', 'fullAddress', 'status']
                }
            ]
        });
        if (!users) {
            const error = new Error('User not found');
            error.statusCode = 404;
            throw error;
        }
        return res.status(200).json({ data: users });
    }
    catch (error) {
        console.error("Loi server:", error);
        return res.status(500).json({ message: "Loi server, vui lòng thử lại sau!" });
    }

}

exports.getUserEdit = async (req, res, next) => {
    try {
        const userId = req.params.id;
        const { status, role } = req.body;

        const users = await usersModel.findByPk(userId);
        if (!users) {
            return res.status(404).json({ message: "Sản phẩm không tồn tại!" });
        }

        await users.update({
            status,
            role
        });

        return res.status(200).json({ data: users });
    } catch (error) {
        console.error("Lỗi khi cập nhật sản phẩm:", error);
        res.status(500).json({ message: "Lỗi khi cập nhật sản phẩm!", error });
    }
};


exports.getUserDelete = async (req, res, next) => {
    try {
        const userId = req.params.id;
        const users = await usersModel.findByPk(userId);

        if (!users) {
            return res.status(404).json({ message: "Sản phẩm không tồn tại!" });
        }

        await users.destroy();
        return res.status(200).json({ data: users });
    } catch (error) {
        console.error("Lỗi khi xóa tài khoản:", error);
        res.status(500).json({ message: "Lỗi khi xóa tài khoản!", error });
    }
}
