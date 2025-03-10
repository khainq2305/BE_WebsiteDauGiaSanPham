class auctionController {

   static async getProfile(req, res) {
      try {
         res.status(200).render("client/pages/auth/profile", {

            layout: "client/layout",
            title: "Thông tin người dùng"
         })
      }
      catch (error) {
         console.log(error);
      }
   }


   static async getPostAuctionProduct(req, res) {
      try {
         res.status(200).render("client/pages/auth/postAuctionProduct", {

            layout: "client/layout",
            title: "Đăng bán sản phẩm"
         })
      }
      catch (error) {
         console.log(error);
      }
   }
}

module.exports = auctionController;