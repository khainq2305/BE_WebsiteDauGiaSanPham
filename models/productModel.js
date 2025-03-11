const { DataTypes } = require('sequelize');
const connection = require('./db');

const ProductModel = connection.define('Product', {
   id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
   },
   name: {
      type: DataTypes.STRING,
      allowNull: false,
   },
   description: {
      type: DataTypes.TEXT,
   },
   categoriesId: { 
      type: DataTypes.INTEGER,
      allowNull: false,
   },
   bidsId: { 
      type: DataTypes.INTEGER,
      allowNull: true,
   },
   status: {
      type: DataTypes.ENUM('Notyetauctioned', 'auctioning', 'Auctioned'),
      allowNull: false,
   }
}, {
   tableName: 'products',
   timestamps: false, 
});

module.exports = ProductModel;
