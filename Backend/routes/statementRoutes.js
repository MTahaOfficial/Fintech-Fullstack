const express = require("express");
const router = express.Router();

const {
  generateStatement,
} = require("../controllers/statementController");

router.get("/:userId", generateStatement);

module.exports = router;