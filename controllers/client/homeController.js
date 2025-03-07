class homeController {
    static async getHome(req, res) {
        try {
            res.status(200).render('client/pages/index', {
                layout: "client/layout",
                title: "Home",
            })
        } catch(error) {
            console.log(error);
            
        }
    }
}

module.exports = homeController;