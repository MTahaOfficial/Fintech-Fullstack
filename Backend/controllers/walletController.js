const Wallet = require("../models/Wallet");
const Transaction = require("../models/Transaction");
const User = require("../models/User");

const {
  createNotification,
} = require("./notificationController");

exports.getWallet = async (req, res) => {
  try {
    const { userId } = req.params;

    let wallet = await Wallet.findOne({ user: userId });

    if (!wallet) {
      wallet = await Wallet.create({
        user: userId,
        balance: 0,
      });
    }

    res.status(200).json({
      success: true,
      wallet,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch wallet",
      error: error.message,
    });
  }
};

exports.addMoney = async (req, res) => {
  try {
    const { userId, amount } = req.body;

    let wallet = await Wallet.findOne({ user: userId });

    if (!wallet) {
      wallet = await Wallet.create({
        user: userId,
        balance: 0,
      });
    }

    wallet.balance += Number(amount);
    await wallet.save();

    const transaction = await Transaction.create({
      user: userId,
      type: "income",
      amount,
      category: "Wallet",
      description: "Money added to wallet",
    });

    await createNotification({
      user: userId,
      title: "Money Added",
      message: `$${Number(amount).toLocaleString()} has been added to your wallet.`,
      type: "wallet",
      icon: "wallet",
      actionUrl: "/wallet",
    });

    res.status(200).json({
      success: true,
      message: "Money added successfully",
      wallet,
      transaction,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to add money",
      error: error.message,
    });
  }
};

exports.withdrawMoney = async (req, res) => {
  try {
    const { userId, amount } = req.body;

    const wallet = await Wallet.findOne({ user: userId });

    if (!wallet) {
      return res.status(404).json({
        success: false,
        message: "Wallet not found",
      });
    }

    if (wallet.balance < Number(amount)) {
      return res.status(400).json({
        success: false,
        message: "Insufficient balance",
      });
    }

    wallet.balance -= Number(amount);
    await wallet.save();

    const transaction = await Transaction.create({
      user: userId,
      type: "withdraw",
      amount,
      category: "Wallet",
      description: "Money withdrawn from wallet",
    });

    await createNotification({
      user: userId,
      title: "Money Withdrawn",
      message: `$${Number(amount).toLocaleString()} has been withdrawn from your wallet.`,
      type: "wallet",
      icon: "withdraw",
      actionUrl: "/wallet",
    });

    res.status(200).json({
      success: true,
      message: "Money withdrawn successfully",
      wallet,
      transaction,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to withdraw money",
      error: error.message,
    });
  }
};

exports.sendMoney = async (req, res) => {
  try {
    const { senderId, receiverEmail, amount, description } = req.body;

    if (!senderId || !receiverEmail || !amount) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    if (Number(amount) <= 0) {
      return res.status(400).json({
        success: false,
        message: "Amount must be greater than zero",
      });
    }

    const senderWallet = await Wallet.findOne({
      user: senderId,
    });

    if (!senderWallet) {
      return res.status(404).json({
        success: false,
        message: "Sender wallet not found",
      });
    }

    const receiver = await User.findOne({
      email: receiverEmail,
    });

    if (!receiver) {
      return res.status(404).json({
        success: false,
        message: "Receiver not found",
      });
    }

    if (receiver._id.toString() === senderId) {
      return res.status(400).json({
        success: false,
        message: "Cannot send money to yourself",
      });
    }

    let receiverWallet = await Wallet.findOne({
      user: receiver._id,
    });

    if (!receiverWallet) {
      receiverWallet = await Wallet.create({
        user: receiver._id,
        balance: 0,
      });
    }

    if (senderWallet.balance < Number(amount)) {
      return res.status(400).json({
        success: false,
        message: "Insufficient balance",
      });
    }

    senderWallet.balance -= Number(amount);
    receiverWallet.balance += Number(amount);

    await senderWallet.save();
    await receiverWallet.save();

    await Transaction.create({
      user: senderId,
      type: "transfer",
      amount,
      category: "Transfer",
      description: description || `Sent money to ${receiver.email}`,
      status: "completed",
    });

    await Transaction.create({
      user: receiver._id,
      type: "income",
      amount,
      category: "Transfer",
      description: "Received money from another user",
      status: "completed",
    });

    await createNotification({
      user: senderId,
      title: "Money Sent",
      message: `$${Number(amount).toLocaleString()} sent to ${receiver.email}.`,
      type: "transaction",
      icon: "send",
      actionUrl: "/transactions",
    });

    await createNotification({
      user: receiver._id,
      title: "Money Received",
      message: `$${Number(amount).toLocaleString()} received from another user.`,
      type: "transaction",
      icon: "receive",
      actionUrl: "/transactions",
    });

    res.status(200).json({
      success: true,
      message: "Money sent successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};