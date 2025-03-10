class indexController {
   static async getClient(req, res) {
      try {
         res.startus(200).render("views/client/index", {

            layout: "client/layout",
            title: "Trang chủ"
         })
      }
      catch (error) {
         console.log(error);
      }
   }
}

module.exports = indexController;