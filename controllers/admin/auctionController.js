const jwt = require("jsonwebtoken");
const auctionsModels = require("../../models/auctionsModel");
const { AuctionModel, ProductModel, CategoryModel, ImageModel } = require('../../models/associationsModel');

const JWT_SECRET = process.env.JWT_SECRET || "your_secret_key";

class auctionController {

   //--------------------------[ GET ALL ]---------------------------
   static async getAuction(req, res) {
      try {
         const auctions = await auctionsModels.findAll();

         return res.status(200).json({ data: auctions });
      } catch (error) {
         console.error("Lỗi server:", error);
         return res.status(500).json({ message: "Lỗi server, vui lòng thử lại sau!" });
      }
   }

   //--------------------------[ GET BY ID ]---------------------------
   static async getAuctionById(req, res) {
      try {   
         const { id } = req.params;

         const auction = await auctionsModels.findOne({
            where: { id },
            include: [
               {
                  model: ProductModel,
                  as: 'product',
                  attributes: ['name'],
                  include: [
                     {
                        model: CategoryModel,
                        as: 'category',
                        attributes: ['name'],
                     },
                     {
                        model: ImageModel,
                        as: 'images',
                        attributes: ['image'],
                     }
                  ]
               }
            ]
         });

         if (!auction) {
            return res.status(404).json({ message: "Phiên đấu giá không tồn tại!" });
         }

         return res.status(200).json({ data: auction });
      } catch (error) {
         console.error("Lỗi server:", error);
         return res.status(500).json({ message: "Lỗi server, vui lòng thử lại sau!" });
      }
   }

   //--------------------------[ CREATE ]---------------------------
   static async createAuction(req, res) {
      try {
        
         const { productId, startingPrice, startTime, endTime, priceStep, priceMaxStep } = req.body;

         const auction = await auctionsModels.create({
            productId,
            userId,
            startingPrice,
            startTime,
            endTime,
            priceStep,
            priceMaxStep,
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

   //--------------------------[ UPDATE ]---------------------------
   static async updateAuction(req, res) {
      try {
       
         const { id } = req.params;
         const { productId, startingPrice, startTime, endTime, priceStep, priceMaxStep, status } = req.body;

         const auction = await auctionsModels.findOne({ where: { id } });
         if (!auction) {
            return res.status(404).json({ message: "Phiên đấu giá không tồn tại!" });
         }

         await auctionsModels.update(
            {
               productId,
               userId,
               startingPrice,
               startTime,
               endTime,
               priceStep,
               priceMaxStep,
               status,
            },
            { where: { id } }
         );

         const updatedAuction = await auctionsModels.findOne({ where: { id } });

         return res.status(200).json({ message: "Cập nhật phiên đấu giá thành công!", data: updatedAuction });

      } catch (error) {
         console.error("Lỗi server:", error);
         res.status(500).json({ message: "Lỗi server, vui lòng thử lại sau!" });
      }
   }

   //--------------------------[ DELETE ]---------------------------


   static async deleteAuction(req, res) {
      try {
         const { id } = req.params;

         const auction = await auctionsModels.findOne({ where: { id } });
         if (!auction) {
            return res.status(404).json({ message: "Phiên đấu giá không tồn tại!" });
         }

         await auctionsModels.destroy({ where: { id } });

         return res.status(200).json({ message: "Xóa phiên đấu giá thành công!" });

      } catch (error) {
         console.error("Lỗi server:", error);
         return res.status(500).json({ message: "Lỗi server, vui lòng thử lại sau!" });
      }
   }


}

module.exports = auctionController;
