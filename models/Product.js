// backend/models/Product.js
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Product = sequelize.define("Product", {
  emri: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  pershkrimi: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  cmimi: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0.0,
  },
  kategoria: {
    type: DataTypes.STRING,
    defaultValue: "Te pergjithshme",
  },
});

module.exports = Product;
