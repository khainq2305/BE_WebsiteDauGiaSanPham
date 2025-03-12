const CategoryModel = require('./CategoryModel'); 
const ProductModel = require('./productModel'); 
const AuctionModel = require('./auctionsModel');
const ImageModel = require('./imagesModel'); 
const AddressModel = require('./addressModel');
const UserModel = require('./userModel');

//--------------------- [ Thiết lập quan hệ ]------------------------
AuctionModel.belongsTo(ProductModel, { foreignKey: 'productId', as: 'product' });
ProductModel.hasOne(AuctionModel, { foreignKey: 'productId', as: 'auction' });

ProductModel.belongsTo(CategoryModel, { foreignKey: 'categoriesId', as: 'category' });
ProductModel.hasMany(ImageModel, { foreignKey: 'productId', as: 'images' });

UserModel.hasMany(AddressModel, { foreignKey: 'userId', as: 'address' });

module.exports = { CategoryModel, ProductModel, AuctionModel, ImageModel };
