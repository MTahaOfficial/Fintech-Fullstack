const User = require("../models/User");
const bcrypt = require("bcryptjs");
const { createNotification } = require("./notificationController");

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { fullName, phone, address, cnic, occupation, nationality } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { fullName, phone, address, cnic, occupation, nationality },
      { new: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    await createNotification({
      user: req.params.id,
      title: "Profile Updated",
      message: "Your profile information was updated successfully.",
      type: "profile",
      icon: "user",
      actionUrl: "/profile",
    });

    res.json({
      success: true,
      message: "Profile updated successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const isMatched = await bcrypt.compare(currentPassword, user.password);

    if (!isMatched) {
      return res.status(400).json({
        success: false,
        message: "Current password is incorrect",
      });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    await createNotification({
      user: req.params.id,
      title: "Password Changed",
      message: "Your account password was changed successfully.",
      type: "security",
      icon: "lock",
      actionUrl: "/profile",
    });

    res.json({
      success: true,
      message: "Password changed successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to change password",
      error: error.message,
    });
  }
};