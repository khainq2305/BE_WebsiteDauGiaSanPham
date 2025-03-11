const { DataTypes } = require('sequelize');
const connection = require('./db');

const auctionsModels = connection.define('Auctions', {
   id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
   },
   productId: {
      type: DataTypes.INTEGER,
      allowNull: false,
   },
   userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
   },
   startingPrice: {
      type: DataTypes.FLOAT,
      allowNull: false,
   },
   startTime: {
      type: DataTypes.DATE,
      allowNull: false,
   },
   endTime: {
      type: DataTypes.DATE,
      allowNull: false,
   },
   status: {
      type: DataTypes.ENUM('Upcoming', 'Ongoing', 'Completed', 'Cancelled'),
      allowNull: false,
      defaultValue: 'Upcoming',
   },
   priceStep: {
      type: DataTypes.FLOAT,
      allowNull: false,
   },
   priceMaxStep: {
      type: DataTypes.FLOAT,
      allowNull: false,
   }
}, {
   tableName: 'auctions',
   timestamps: false,
});

module.exports = auctionsModels;
