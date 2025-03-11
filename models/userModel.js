const connection = require('../models/db');
const { DataTypes } = require('sequelize');
const bcrypt = require('bcryptjs');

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
   phone:{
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
}, {
   tableName: 'users',
   timestamps: false,
});

User.beforeCreate(async (user, options) => {
   const salt = await bcrypt.genSalt(10);
   user.password = await bcrypt.hash(user.password, salt);
});

User.comparePassword = async (password, hashedPassword) => {
   return await bcrypt.compare(password, hashedPassword);
};

module.exports = User;
