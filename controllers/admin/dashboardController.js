class dashboardController {
    static async getAdmin(req, res) {
        try {
            res.status(200).render('admin/pages/dashboard', {
                layout: "admin/layout",
                title: "Dashboard",
            })
        } catch(error) {
            console.log(error);
            
        }
    }
}

module.exports = dashboardController;