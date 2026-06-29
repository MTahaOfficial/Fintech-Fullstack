const mongoose = require("mongoose");

const LinkedAccountSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    bankName: {
      type: String,
      required: true,
      trim: true,
    },

    accountTitle: {
      type: String,
      required: true,
      trim: true,
    },

    accountNumber: {
      type: String,
      required: true,
      trim: true,
    },

    iban: {
      type: String,
      default: "",
      trim: true,
    },

    accountType: {
      type: String,
      enum: ["Current", "Savings", "Business"],
      default: "Savings",
    },

    status: {
      type: String,
      enum: ["Verified", "Pending", "Rejected"],
      default: "Pending",
    },

    isDefault: {
      type: Boolean,
      default: false,
    },

    currency: {
      type: String,
      default: "PKR",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("LinkedAccount", LinkedAccountSchema);