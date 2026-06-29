const Card = require("../models/Card");
const { createNotification } = require("./notificationController");

exports.createCard = async (req, res) => {
  try {
    const {
      userId,
      cardNumber,
      cardHolder,
      expiryDate,
      cvv,
      type,
      balance,
      spendingLimit,
    } = req.body;

    const existingCard = await Card.findOne({ cardNumber });

    if (existingCard) {
      return res.status(400).json({
        success: false,
        message: "Card already exists",
      });
    }

    const card = await Card.create({
      user: userId,
      cardNumber,
      cardHolder,
      expiryDate,
      cvv,
      type,
      balance,
      spendingLimit,
    });

    await createNotification({
      user: userId,
      title: "Card Added",
      message: "Your new card has been added successfully.",
      type: "system",
      icon: "card",
      actionUrl: "/cards",
    });

    res.status(201).json({
      success: true,
      message: "Card created successfully",
      card,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create card",
      error: error.message,
    });
  }
};

exports.getCards = async (req, res) => {
  try {
    const cards = await Card.find({
      user: req.params.userId,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: cards.length,
      cards,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch cards",
      error: error.message,
    });
  }
};

exports.getCardDetails = async (req, res) => {
  try {
    const card = await Card.findById(req.params.cardId);

    if (!card) {
      return res.status(404).json({
        success: false,
        message: "Card not found",
      });
    }

    res.status(200).json({
      success: true,
      card,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch card details",
      error: error.message,
    });
  }
};

exports.freezeCard = async (req, res) => {
  try {
    const card = await Card.findByIdAndUpdate(
      req.params.cardId,
      { status: "Frozen" },
      { new: true }
    );

    if (!card) {
      return res.status(404).json({
        success: false,
        message: "Card not found",
      });
    }

    await createNotification({
      user: card.user,
      title: "Card Frozen",
      message: "Your card has been frozen successfully.",
      type: "security",
      icon: "card",
      actionUrl: "/cards",
    });

    res.status(200).json({
      success: true,
      message: "Card frozen successfully",
      card,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to freeze card",
      error: error.message,
    });
  }
};

exports.unfreezeCard = async (req, res) => {
  try {
    const card = await Card.findByIdAndUpdate(
      req.params.cardId,
      { status: "Active" },
      { new: true }
    );

    if (!card) {
      return res.status(404).json({
        success: false,
        message: "Card not found",
      });
    }

    await createNotification({
      user: card.user,
      title: "Card Activated",
      message: "Your card has been activated successfully.",
      type: "security",
      icon: "card",
      actionUrl: "/cards",
    });

    res.status(200).json({
      success: true,
      message: "Card activated successfully",
      card,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to activate card",
      error: error.message,
    });
  }
};

exports.deleteCard = async (req, res) => {
  try {
    const card = await Card.findByIdAndDelete(req.params.cardId);

    if (!card) {
      return res.status(404).json({
        success: false,
        message: "Card not found",
      });
    }

    await createNotification({
      user: card.user,
      title: "Card Deleted",
      message: "Your card has been removed from your account.",
      type: "security",
      icon: "card",
      actionUrl: "/cards",
    });

    res.status(200).json({
      success: true,
      message: "Card deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete card",
      error: error.message,
    });
  }
};