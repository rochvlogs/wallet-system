// const express = require("express");
// const { connectDB, sequelize } = require("./config/db");

// const app = express();

// app.use(express.json());

// connectDB();

// sequelize.sync();

// app.get("/", (req, res) => {
//   res.send("Wallet System API Running");
// });

// app.listen(3000, () => {
//   console.log("Server running on port 3000");
// });


// const express = require("express");
// const { connectDB, sequelize } = require("./config/db");

// require("./models/wallet.model");
// require("./models/ledger.model");
// require("./models/order.model");

// const app = express();

// app.use(express.json());

// connectDB();

// sequelize.sync();

// app.get("/", (req, res) => {
//   res.send("Wallet System API Running");
// });

// app.listen(3000, () => {
//   console.log("Server running on port 3000");
// });



const express = require("express");
const { connectDB, sequelize } = require("./config/db");

require("./models/wallet.model");
require("./models/ledger.model");
require("./models/order.model");

const walletRoutes = require("./routes/wallet.routes");
const orderRoutes = require("./routes/order.routes");

const app = express();

app.use(express.json());

connectDB();

sequelize.sync();

app.use(walletRoutes);
app.use(orderRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});