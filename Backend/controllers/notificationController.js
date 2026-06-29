const Notification = require("../models/Notification");

/*
===========================================
Get All Notifications of Logged-in User
GET /api/notifications/:userId
===========================================
*/

exports.getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({
      user: req.params.userId,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: notifications.length,
      notifications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch notifications",
      error: error.message,
    });
  }
};

/*
===========================================
Create Notification
(Used internally by backend)
===========================================
*/

exports.createNotification = async ({
  user,
  title,
  message,
  type = "system",
  icon = "bell",
  actionUrl = "",
}) => {
  try {
    await Notification.create({
      user,
      title,
      message,
      type,
      icon,
      actionUrl,
    });
  } catch (error) {
    console.log("Notification Error:", error.message);
  }
};

/*
===========================================
Mark One Notification As Read
PUT /api/notifications/read/:id
===========================================
*/

exports.markAsRead = async (req, res) => {
  try {
    const notification =
      await Notification.findByIdAndUpdate(
        req.params.id,
        {
          isRead: true,
        },
        {
          new: true,
        }
      );

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: "Notification not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Notification marked as read",
      notification,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/*
===========================================
Mark All Notifications As Read
PUT /api/notifications/read-all/:userId
===========================================
*/

exports.markAllAsRead = async (req, res) => {
  try {
    await Notification.updateMany(
      {
        user: req.params.userId,
        isRead: false,
      },
      {
        isRead: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "All notifications marked as read",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/*
===========================================
Delete Notification
DELETE /api/notifications/:id
===========================================
*/

exports.deleteNotification = async (req, res) => {
  try {
    const notification =
      await Notification.findByIdAndDelete(req.params.id);

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: "Notification not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Notification deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};