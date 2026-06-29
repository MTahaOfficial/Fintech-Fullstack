const express = require("express");
const router = express.Router();

const {
  getWallet,
  addMoney,
  withdrawMoney,
  sendMoney,
} = require("../controllers/walletController");

router.get("/:userId", getWallet);
router.post("/add-money", addMoney);
router.post("/withdraw", withdrawMoney);
router.post("/send-money", sendMoney);

module.exports = router;