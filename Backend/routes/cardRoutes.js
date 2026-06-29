const express = require("express");
const router = express.Router();

const {
  createCard,
  getCards,
  getCardDetails,
  freezeCard,
  unfreezeCard,
  deleteCard,
} = require("../controllers/cardController");

router.post("/", createCard);

router.get("/:userId", getCards);

router.get("/details/:cardId", getCardDetails);

router.put("/freeze/:cardId", freezeCard);

router.put("/unfreeze/:cardId", unfreezeCard);

router.delete("/:cardId", deleteCard);

module.exports = router;