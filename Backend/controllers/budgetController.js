const Budget = require("../models/Budget");
const Transaction = require("../models/Transaction");
const { createNotification } = require("./notificationController");

exports.createBudget = async (req, res) => {
  try {
    const { userId, category, amount, month, year } = req.body;

    const existingBudget = await Budget.findOne({
      user: userId,
      category,
      month,
      year,
    });

    if (existingBudget) {
      return res.status(400).json({
        success: false,
        message: "Budget already exists for this category and month.",
      });
    }

    const budget = await Budget.create({
      user: userId,
      category,
      amount,
      month,
      year,
    });

    await createNotification({
      user: userId,
      title: "Budget Created",
      message: `${category} budget has been created successfully.`,
      type: "system",
      icon: "budget",
      actionUrl: "/budget-planner",
    });

    res.status(201).json({
      success: true,
      message: "Budget created successfully.",
      budget,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getBudgets = async (req, res) => {
  try {
    const { userId } = req.params;

    const budgets = await Budget.find({ user: userId }).sort({
      createdAt: -1,
    });

    const transactions = await Transaction.find({
      user: userId,
      type: { $in: ["expense", "withdraw", "transfer"] },
    });

    const updatedBudgets = budgets.map((budget) => {
      const spent = transactions
        .filter((transaction) => transaction.category === budget.category)
        .reduce((sum, transaction) => sum + Number(transaction.amount), 0);

      const status = spent > budget.amount ? "Exceeded" : "Active";

      return {
        ...budget._doc,
        spent,
        remaining: budget.amount - spent,
        status,
      };
    });

    res.status(200).json({
      success: true,
      count: updatedBudgets.length,
      budgets: updatedBudgets,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updateBudget = async (req, res) => {
  try {
    const { category, amount, month, year } = req.body;

    const budget = await Budget.findByIdAndUpdate(
      req.params.budgetId,
      { category, amount, month, year },
      { new: true }
    );

    if (!budget) {
      return res.status(404).json({
        success: false,
        message: "Budget not found.",
      });
    }

    await createNotification({
      user: budget.user,
      title: "Budget Updated",
      message: `${budget.category} budget has been updated.`,
      type: "system",
      icon: "budget",
      actionUrl: "/budget-planner",
    });

    res.status(200).json({
      success: true,
      message: "Budget updated successfully.",
      budget,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deleteBudget = async (req, res) => {
  try {
    const budget = await Budget.findByIdAndDelete(req.params.budgetId);

    if (!budget) {
      return res.status(404).json({
        success: false,
        message: "Budget not found.",
      });
    }

    await createNotification({
      user: budget.user,
      title: "Budget Deleted",
      message: `${budget.category} budget has been deleted.`,
      type: "system",
      icon: "budget",
      actionUrl: "/budget-planner",
    });

    res.status(200).json({
      success: true,
      message: "Budget deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};