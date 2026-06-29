const LinkedAccount = require("../models/LinkedAccount");
const { createNotification } = require("./notificationController");

/*
===========================================
Create Linked Account
POST /api/linked-accounts
===========================================
*/

exports.addLinkedAccount = async (req, res) => {
  try {
    const {
      userId,
      bankName,
      accountTitle,
      accountNumber,
      iban,
      accountType,
      currency,
    } = req.body;

    const exists = await LinkedAccount.findOne({
      user: userId,
      accountNumber,
    });

    if (exists) {
      return res.status(400).json({
        success: false,
        message: "This account is already linked.",
      });
    }

    const totalAccounts = await LinkedAccount.countDocuments({
      user: userId,
    });

    const account = await LinkedAccount.create({
      user: userId,
      bankName,
      accountTitle,
      accountNumber,
      iban,
      accountType,
      currency,
      isDefault: totalAccounts === 0,
      status: "Verified",
    });

    await createNotification({
      user: userId,
      title: "Bank Account Linked",
      message: `${bankName} account has been linked successfully.`,
      type: "system",
      icon: "bank",
      actionUrl: "/linked-accounts",
    });

    res.status(201).json({
      success: true,
      message: "Bank account linked successfully.",
      account,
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
Get All Linked Accounts
GET /api/linked-accounts/:userId
===========================================
*/

exports.getLinkedAccounts = async (req, res) => {
  try {
    const accounts = await LinkedAccount.find({
      user: req.params.userId,
    }).sort({
      isDefault: -1,
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: accounts.length,
      accounts,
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
Set Default Account
PUT /api/linked-accounts/default/:accountId
===========================================
*/

exports.setDefaultAccount = async (req, res) => {
  try {
    const account = await LinkedAccount.findById(req.params.accountId);

    if (!account) {
      return res.status(404).json({
        success: false,
        message: "Account not found.",
      });
    }

    await LinkedAccount.updateMany(
      { user: account.user },
      { isDefault: false }
    );

    account.isDefault = true;
    await account.save();

    await createNotification({
      user: account.user,
      title: "Default Bank Updated",
      message: `${account.bankName} is now your default bank account.`,
      type: "system",
      icon: "bank",
      actionUrl: "/linked-accounts",
    });

    res.status(200).json({
      success: true,
      message: "Default account updated.",
      account,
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
Delete Linked Account
DELETE /api/linked-accounts/:accountId
===========================================
*/

exports.deleteLinkedAccount = async (req, res) => {
  try {
    const account = await LinkedAccount.findByIdAndDelete(
      req.params.accountId
    );

    if (!account) {
      return res.status(404).json({
        success: false,
        message: "Account not found.",
      });
    }

    const remainingAccounts = await LinkedAccount.find({
      user: account.user,
    });

    if (
      account.isDefault &&
      remainingAccounts.length > 0
    ) {
      remainingAccounts[0].isDefault = true;
      await remainingAccounts[0].save();
    }

    await createNotification({
      user: account.user,
      title: "Bank Account Removed",
      message: `${account.bankName} account has been removed.`,
      type: "system",
      icon: "bank",
      actionUrl: "/linked-accounts",
    });

    res.status(200).json({
      success: true,
      message: "Linked account removed successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};