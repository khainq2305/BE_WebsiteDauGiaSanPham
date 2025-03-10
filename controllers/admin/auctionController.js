const jwt = require("jsonwebtoken");
const auctionsModels = require("../../models/auctionsModels");

const JWT_SECRET = process.env.JWT_SECRET || "your_secret_key";

class auctionController {
   static async createAuction(req, res) {
      try {
         if (!req.headers.authorization || !req.headers.authorization.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Bạn chưa đăng nhập hoặc token không hợp lệ!" });
         }

         const token = req.headers.authorization.split(" ")[1];

         let decoded;
         try {
            decoded = jwt.verify(token, JWT_SECRET);
         } catch (error) {
            if (error.name === "TokenExpiredError") {
               return res.status(401).json({ message: "Token đã hết hạn, vui lòng đăng nhập lại!" });
            }
            return res.status(401).json({ message: "Token không hợp lệ!" });
         }

         const { id: user_id, role } = decoded;

         if (!role || role !== 1) {
            return res.status(403).json({ message: "Bạn không có quyền tạo phiên đấu giá!" });
         }

         const { product_id, starting_price, start_time, end_time, price_step, price_step_max } = req.body;

         const auction = await auctionsModels.create({
            product_id,
            user_id,
            starting_price,
            start_time,
            end_time,
            price_step,
            price_step_max,
            status: "Upcoming",
         });

         return res.status(201).json({
            message: "Tạo phiên đấu giá thành công!",
            data: auction,
         });

      } catch (error) {
         console.error("Lỗi server:", error);
         return res.status(500).json({ message: "Lỗi server, vui lòng thử lại sau!" });
      }
   }

   static async deleteAuction(req, res) {
      try {
         if (!req.headers.authorization || !req.headers.authorization.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Bạn chưa đăng nhập hoặc token không hợp lệ!" });
         }

         const token = req.headers.authorization.split(" ")[1];
         
         let decoded;
         try {
            decoded = jwt.verify(token, JWT_SECRET);
         } catch (error) {
            if (error.name === "TokenExpiredError") {
               return res.status(401).json({ message: "Token đã hết hạn, vui lòng đăng nhập lại!" });
            }
            return res.status(401).json({ message: "Token không hợp lệ!" });
         }

         const { id: user_id, role } = decoded;

         if (!role || role !== 1) {
            return res.status(403).json({ message: "Bạn không có quyền xóa phiên đấu giá!" });
         }

         const { id } = req.params;
         console.log(id);
         
         
         const auction = await auctionsModels.findByPk(id);
         if (!auction) {
            return res.status(404).json({ message: "Phiên đấu giá không tồn tại!" });
         }

         await auction.destroy();

         return res.status(200).json({ message: "Xóa phiên đấu giá thành công!" });

      } catch (error) {
         console.error("Lỗi server:", error);
         return res.status(500).json({ message: "Lỗi server, vui lòng thử lại sau!" });
      }
   }
}

module.exports = auctionController;
