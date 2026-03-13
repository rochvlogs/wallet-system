const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Order = sequelize.define("Order", {

  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },

  client_id: DataTypes.STRING,

  amount: DataTypes.FLOAT,

  status: {
    type: DataTypes.STRING,
    defaultValue: "created"
  },

  fulfillment_id: DataTypes.STRING

});

module.exports = Order;