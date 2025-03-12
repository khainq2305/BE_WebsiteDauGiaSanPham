const { DataTypes } = require('sequelize');
const connection = require('./db');

const User = connection.define('User', {
   id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
   },
   name: {
      type: DataTypes.STRING,
      allowNull: true
   },
   email: {
      type: DataTypes.STRING,
      allowNull: true,
      unique: true
   },
   phone: {
      type: DataTypes.STRING,
      allowNull: true
   },
   password: {
      type: DataTypes.STRING,
      allowNull: true
   },
   role: {
      type: DataTypes.TINYINT,
      allowNull: true
   },
   status: {
      type: DataTypes.TINYINT,
      allowNull: true
   },
   createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
   },
   updateAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
   }
}, {
   tableName: 'users',
   timestamps: false,
});

module.exports = User;
