const { DataTypes } = require('sequelize');
const connection = require('../models/db');

const auctionsModels = connection.define('Auctions', {
   id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
   },
   product_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
   },
   user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
   },
   starting_price: {
      type: DataTypes.FLOAT,
      allowNull: false,
   },
   start_time: {
      type: DataTypes.DATE,
      allowNull: false,
   },
   end_time: {
      type: DataTypes.DATE,
      allowNull: false,
   },
   status: {
      type: DataTypes.ENUM('Upcoming', 'Ongoing', 'Completed', 'Cancelled'),
      allowNull: false,
      defaultValue: 'Upcoming',
   },
   price_step: {
      type: DataTypes.FLOAT,
      allowNull: false,
   },
   price_step_max: {
      type: DataTypes.FLOAT,
      allowNull: false,
   }
}, {
   tableName: 'auctions',
   timestamps: false,
});

module.exports = auctionsModels;
