const Wallet = require("../models/wallet.model");
const Order = require("../models/order.model");
const axios = require("axios");

exports.createOrder = async (req, res) => {

  const clientId = req.headers["client-id"];
  const { amount } = req.body;

  const wallet = await Wallet.findByPk(clientId);

  if (!wallet || wallet.balance < amount) {
    return res.status(400).json({
      message: "Insufficient balance"
    });
  }

  wallet.balance -= amount;
  await wallet.save();

  const order = await Order.create({
    client_id: clientId,
    amount
  });

  const fulfillment = await axios.post(
    "https://jsonplaceholder.typicode.com/posts",
    {
      userId: clientId,
      title: order.id
    }
  );

  order.fulfillment_id = fulfillment.data.id;
  order.status = "fulfilled";

  await order.save();

  res.json(order);
};

exports.getOrder = async (req, res) => {

  const order = await Order.findByPk(req.params.order_id);

  res.json(order);
};