const express = require("express");
const router = express.Router();

const {
  getTransactions,
  createTransaction,
} = require("../controllers/transactionController");

router.get("/:userId", getTransactions);
router.post("/", createTransaction);

module.exports = router;