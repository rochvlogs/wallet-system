const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "wallet_system", // database name
  "root",          // username
  "",              // password (XAMPP default is empty)
  {
    host: "localhost",
    dialect: "mysql",
    logging: false
  }
);

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("MySQL Connected Successfully");
  } catch (error) {
    console.error("Database connection failed:", error);
  }
};

module.exports = { sequelize, connectDB };