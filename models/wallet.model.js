const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Wallet = sequelize.define("Wallet", {

  client_id: {
    type: DataTypes.STRING,
    primaryKey: true
  },

  balance: {
    type: DataTypes.FLOAT,
    defaultValue: 0
  }

});

module.exports = Wallet;