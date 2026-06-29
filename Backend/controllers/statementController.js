const PDFDocument = require("pdfkit");
const User = require("../models/User");
const Wallet = require("../models/Wallet");
const Transaction = require("../models/Transaction");

exports.generateStatement = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId).select("-password");
    const wallet = await Wallet.findOne({ user: userId });

    const transactions = await Transaction.find({ user: userId }).sort({
      createdAt: -1,
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const doc = new PDFDocument({ margin: 50 });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=${user.fullName}-statement.pdf`
    );

    doc.pipe(res);

    doc.fontSize(24).text("FinEdge Bank Statement", { align: "center" });
    doc.moveDown();

    doc.fontSize(12).text(`Name: ${user.fullName}`);
    doc.text(`Email: ${user.email}`);
    doc.text(`Account Status: ${user.status}`);
    doc.text(`Wallet Balance: $${wallet?.balance || 0}`);
    doc.text(`Generated On: ${new Date().toLocaleString()}`);

    doc.moveDown();
    doc.fontSize(18).text("Transaction History");
    doc.moveDown();

    transactions.forEach((tx, index) => {
      doc
        .fontSize(11)
        .text(`${index + 1}. ${tx.description || tx.category}`)
        .text(`Type: ${tx.type}`)
        .text(`Category: ${tx.category}`)
        .text(`Amount: $${tx.amount}`)
        .text(`Status: ${tx.status}`)
        .text(`Date: ${new Date(tx.createdAt).toLocaleString()}`);

      doc.moveDown();
    });

    doc.end();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to generate statement",
      error: error.message,
    });
  }
};