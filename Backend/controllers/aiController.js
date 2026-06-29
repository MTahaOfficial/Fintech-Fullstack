const Wallet = require("../models/Wallet");
const Transaction = require("../models/Transaction");
const Budget = require("../models/Budget");

exports.getAIInsights = async (req, res) => {
  try {
    const { userId } = req.params;

    const wallet = await Wallet.findOne({ user: userId });

    const transactions = await Transaction.find({
      user: userId,
    }).sort({ createdAt: -1 });

    const budgets = await Budget.find({
      user: userId,
    });

    const totalIncome = transactions
      .filter((item) => item.type === "income")
      .reduce((sum, item) => sum + Number(item.amount), 0);

    const totalExpenses = transactions
      .filter((item) => item.type === "expense" || item.type === "withdraw")
      .reduce((sum, item) => sum + Number(item.amount), 0);

    const totalTransfers = transactions
      .filter((item) => item.type === "transfer")
      .reduce((sum, item) => sum + Number(item.amount), 0);

    const netSavings = totalIncome - totalExpenses - totalTransfers;

    const categoryTotals = {};

    transactions
      .filter((item) => item.type !== "income")
      .forEach((item) => {
        const category = item.category || "General";

        if (!categoryTotals[category]) {
          categoryTotals[category] = 0;
        }

        categoryTotals[category] += Number(item.amount);
      });

    const topCategory = Object.entries(categoryTotals).sort(
      (a, b) => b[1] - a[1]
    )[0];

    const budgetWarnings = budgets.map((budget) => {
      const spent = transactions
        .filter((transaction) => transaction.category === budget.category)
        .reduce((sum, transaction) => sum + Number(transaction.amount), 0);

      const percentage = budget.amount
        ? Math.round((spent / budget.amount) * 100)
        : 0;

      return {
        category: budget.category,
        amount: budget.amount,
        spent,
        percentage,
        status:
          percentage >= 100
            ? "Exceeded"
            : percentage >= 80
            ? "Warning"
            : "Healthy",
      };
    });

    let mainInsight = "Your finances look stable.";

    if (totalExpenses > totalIncome) {
      mainInsight =
        "Your expenses are higher than your income. Try reducing non-essential spending.";
    } else if (netSavings > 0) {
      mainInsight =
        "You are saving money. Consider moving part of your savings into an emergency fund.";
    }

    let spendingAdvice = "Keep tracking your spending regularly.";

    if (topCategory) {
      spendingAdvice = `Your highest spending category is ${topCategory[0]} with $${topCategory[1].toLocaleString()}. Consider reviewing this category.`;
    }

    let budgetAdvice = "Your budgets are under control.";

    const exceededBudget = budgetWarnings.find(
      (item) => item.status === "Exceeded"
    );

    const warningBudget = budgetWarnings.find(
      (item) => item.status === "Warning"
    );

    if (exceededBudget) {
      budgetAdvice = `You have exceeded your ${exceededBudget.category} budget. Reduce spending in this category immediately.`;
    } else if (warningBudget) {
      budgetAdvice = `You have used over 80% of your ${warningBudget.category} budget. Be careful with future spending.`;
    }

    res.status(200).json({
      success: true,
      summary: {
        walletBalance: wallet?.balance || 0,
        totalIncome,
        totalExpenses,
        totalTransfers,
        netSavings,
        topCategory: topCategory
          ? {
              category: topCategory[0],
              amount: topCategory[1],
            }
          : null,
      },
      insights: {
        mainInsight,
        spendingAdvice,
        budgetAdvice,
      },
      budgetWarnings,
      recentTransactions: transactions.slice(0, 5),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to generate AI insights",
      error: error.message,
    });
  }
};