const Wallet = require("../models/wallet.model");
const Ledger = require("../models/ledger.model");

exports.creditWallet = async (req, res) => {

  const { client_id, amount } = req.body;

  let wallet = await Wallet.findByPk(client_id);

  if (!wallet) {
    wallet = await Wallet.create({
      client_id,
      balance: 0
    });
  }

  wallet.balance += amount;

  await wallet.save();

  await Ledger.create({
    client_id,
    type: "credit",
    amount,
    balance_after: wallet.balance
  });

  res.json(wallet);
};

exports.debitWallet = async (req, res) => {

  const { client_id, amount } = req.body;

  const wallet = await Wallet.findByPk(client_id);

  if (!wallet || wallet.balance < amount) {
    return res.status(400).json({
      message: "Insufficient balance"
    });
  }

  wallet.balance -= amount;

  await wallet.save();

  await Ledger.create({
    client_id,
    type: "debit",
    amount,
    balance_after: wallet.balance
  });

  res.json(wallet);
};

exports.getBalance = async (req, res) => {

  const clientId = req.headers["client-id"];

  const wallet = await Wallet.findByPk(clientId);

  res.json({
    balance: wallet ? wallet.balance : 0
  });
};