const { DataTypes } = require('sequelize');
const connection = require('./db');

const addressModel = connection.define('addesss', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    street: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    wardId: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    districtId: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    provinceId: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    fullAddress: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    status: {
        type: DataTypes.STRING,
        allowNull: true
    }
}, {
    tableName: 'address',
    timestamps: false,
});

module.exports = addressModel;
