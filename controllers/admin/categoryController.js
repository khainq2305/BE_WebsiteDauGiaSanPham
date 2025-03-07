class categoryController {
    static async getFormCreate(req, res) {
        try {
            res.status(200).render('admin/pages/categories/create', {
                layout: "admin/layout",
                title: "Create Category",
            })
        } catch(error) {
            console.log(error);
            
        }
    }
}

module.exports = categoryController;