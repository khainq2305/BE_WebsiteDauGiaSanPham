const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../../models/userModel");
require("dotenv").config();

const SECRET_KEY = process.env.SECRET_KEY || "your_secret_key";

class AuthController {
  
  // Đăng ký người dùng
  // static async register(req, res) {
  //   try {
  //     const { name, email, password } = req.body;
  //     console.log("Dữ liệu nhận được:", req.body);

  //     // Kiểm tra đầu vào
  //     if (!name || !email || !password) {
  //       return res.status(400).json({ message: "Vui lòng nhập đầy đủ thông tin!" });
  //     }

  //     // Kiểm tra email đã tồn tại chưa
  //     const existingUser = await User.findOne({ where: { email } });
  //     if (existingUser) {
  //       return res.status(400).json({ message: "Email đã tồn tại!" });
  //     }

  //     // Hash mật khẩu trước khi lưu vào database
  //     // const hashedPassword = await bcrypt.hash(password, 10);

  //     // Tạo người dùng mới
  //     const user = await User.create({ name, email, password: password });

  //     // Tạo token JWT
  //     const token = jwt.sign({ id: user.id, email: user.email }, SECRET_KEY, { expiresIn: "1h" });

  //     return res.status(201).json({
  //       message: "Đăng ký thành công!",
  //       user: { id: user.id, name: user.name, email: user.email },
  //     });

  //   } catch (error) {
  //     console.error("Lỗi server:", error);
  //     return res.status(500).json({ message: "Lỗi server, vui lòng thử lại!", error: error.message });
  //   }
  // }

  // Đăng nhập người dùng
  static async login(req, res) {
    try {
      const { email, password } = req.body;

      // Kiểm tra người dùng có tồn tại không
      const user = await User.findOne({ where: { email } });
      if (!user) {
        return res.status(400).json({ message: "Email hoặc mật khẩu không chính xác!" });
      }

      // Kiểm tra mật khẩu có đúng không
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({ message: "Email hoặc mật khẩu không chính xác!" });
      }

      // Tạo JWT token
      const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, SECRET_KEY, { expiresIn: "1h" });

      return res.status(200).json({
        message: "Đăng nhập thành công!",
        token,
        user: { id: user.id, name: user.name, email: user.email, role: user.role },
      });

    } catch (error) {
      console.error("Lỗi server:", error);
      return res.status(500).json({ message: "Lỗi server, vui lòng thử lại!", error: error.message });
    }
  }
}

module.exports = AuthController;
