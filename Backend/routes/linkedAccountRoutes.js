const express = require("express");
const router = express.Router();

const {
  addLinkedAccount,
  getLinkedAccounts,
  setDefaultAccount,
  deleteLinkedAccount,
} = require("../controllers/linkedAccountController");

router.post("/", addLinkedAccount);

router.get("/:userId", getLinkedAccounts);

router.put("/default/:accountId", setDefaultAccount);

router.delete("/:accountId", deleteLinkedAccount);

module.exports = router;