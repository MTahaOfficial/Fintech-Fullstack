const mongoose = require("mongoose");

const CardSchema = new mongoose.Schema(
  {
    // Card owner
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Card number
    cardNumber: {
      type: String,
      required: true,
      unique: true,
    },

    // Card holder name
    cardHolder: {
      type: String,
      required: true,
    },

    // Expiry date (MM/YY)
    expiryDate: {
      type: String,
      required: true,
    },

    // CVV
    cvv: {
      type: String,
      required: true,
    },

    // Card brand
    type: {
      type: String,
      enum: ["Visa", "Mastercard", "Virtual"],
      default: "Visa",
    },

    // Card status
    status: {
      type: String,
      enum: ["Active", "Frozen", "Blocked"],
      default: "Active",
    },

    // Spending balance/limit
    balance: {
      type: Number,
      default: 0,
    },

    // Daily spending limit
    spendingLimit: {
      type: Number,
      default: 100000,
    },

    // Currency
    currency: {
      type: String,
      default: "PKR",
    },

    // Contactless payments
    contactlessEnabled: {
      type: Boolean,
      default: true,
    },

    // Online transactions
    onlinePaymentsEnabled: {
      type: Boolean,
      default: true,
    },

    // ATM withdrawals
    atmEnabled: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Card", CardSchema);