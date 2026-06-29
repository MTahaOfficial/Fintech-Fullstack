const express = require("express");
const router = express.Router();

const {
  createBudget,
  getBudgets,
  updateBudget,
  deleteBudget,
} = require("../controllers/budgetController");

/*
====================================
Create Budget
POST /api/budgets
====================================
*/
router.post("/", createBudget);

/*
====================================
Get All Budgets
GET /api/budgets/:userId
====================================
*/
router.get("/:userId", getBudgets);

/*
====================================
Update Budget
PUT /api/budgets/:budgetId
====================================
*/
router.put("/:budgetId", updateBudget);

/*
====================================
Delete Budget
DELETE /api/budgets/:budgetId
====================================
*/
router.delete("/:budgetId", deleteBudget);

module.exports = router;