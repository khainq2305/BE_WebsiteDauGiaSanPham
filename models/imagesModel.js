const { DataTypes } = require('sequelize');
const connection = require('./db');

const imagesModel = connection.define('image', {
   id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
   },
   productId: {
      type: DataTypes.INTEGER,
      allowNull: false,
   },
   image: {
      type: DataTypes.TEXT,
      allowNull: false,
   }
}, {
   tableName: 'images',
   timestamps: false,
});

module.exports = imagesModel;
