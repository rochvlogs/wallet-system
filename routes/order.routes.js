const express = require("express");

const router = express.Router();

const orderController = require("../controllers/order.controller");

router.post("/orders", orderController.createOrder);

router.get("/orders/:order_id", orderController.getOrder);

module.exports = router;