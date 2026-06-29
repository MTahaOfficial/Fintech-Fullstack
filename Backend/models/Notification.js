const mongoose = require("mongoose");

const NotificationSchema = new mongoose.Schema(
  {
    // User who owns this notification
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Notification title
    title: {
      type: String,
      required: true,
      trim: true,
    },

    // Notification description
    message: {
      type: String,
      required: true,
      trim: true,
    },

    // Category
    type: {
      type: String,
      enum: [
        "wallet",
        "transaction",
        "profile",
        "security",
        "system",
      ],
      default: "system",
    },

    // Read/Unread
    isRead: {
      type: Boolean,
      default: false,
    },

    // Optional icon name (used by frontend)
    icon: {
      type: String,
      default: "bell",
    },

    // Optional redirect URL
    actionUrl: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Notification",
  NotificationSchema
);