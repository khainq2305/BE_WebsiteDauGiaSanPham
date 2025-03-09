const connection = require('../db');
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
      allowNull: false
   },
   email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
   },
   password: {
      type: DataTypes.STRING,
      allowNull: false
   },
   role: {
    type: DataTypes.TINYINT,
    allowNull: true
 },
}, {
   tableName: 'users',
   timestamps: true,
});

User.beforeCreate(async (user, options) => {
   const salt = await bcrypt.genSalt(10);
   user.password = await bcrypt.hash(user.password, salt);
});

User.comparePassword = async (password, hashedPassword) => {
   return await bcrypt.compare(password, hashedPassword);
};

module.exports = User;
