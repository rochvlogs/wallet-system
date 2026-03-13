const express = require("express");

const router = express.Router();

const walletController = require("../controllers/wallet.controller");

router.post("/admin/wallet/credit", walletController.creditWallet);

router.post("/admin/wallet/debit", walletController.debitWallet);

router.get("/wallet/balance", walletController.getBalance);

module.exports = router;