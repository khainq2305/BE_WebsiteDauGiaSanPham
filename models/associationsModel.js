const CategoryModel = require('./CategoryModel'); 
const ProductModel = require('./productModel'); 
const AuctionModel = require('./auctionsModel');
const ImageModel = require('./imagesModel'); 

//--------------------- [ Thiết lập quan hệ ]------------------------
AuctionModel.belongsTo(ProductModel, { foreignKey: 'productId', as: 'product' });
ProductModel.hasOne(AuctionModel, { foreignKey: 'productId', as: 'auction' });

ProductModel.belongsTo(CategoryModel, { foreignKey: 'categoriesId', as: 'category' });
ProductModel.hasMany(ImageModel, { foreignKey: 'productId', as: 'images' });

module.exports = { CategoryModel, ProductModel, AuctionModel, ImageModel };
