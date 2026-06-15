const { DataTypes } = require('sequelize');
const sequelize = require('../database/dbConnection');

const Product = sequelize.define('product', {
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },

    categoria: {
        type: DataTypes.STRING,
        allowNull: true
    },

    quantidade: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    valor_unitario: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    }
});

module.exports = Product;