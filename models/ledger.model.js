const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Ledger = sequelize.define("Ledger", {

  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },

  client_id: DataTypes.STRING,

  type: DataTypes.STRING,

  amount: DataTypes.FLOAT,

  balance_after: DataTypes.FLOAT

});

module.exports = Ledger;