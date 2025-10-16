// routes/budget.js
import express from "express";
import User from "../models/User.js";
import Expense from "../models/Expense.js";
import MonthlyBudget from "../models/MonthlyBudget.js";

const router = express.Router();

// Get Budget Summary
router.get('/:month/:year', async (req, res) => {
  try {
    const { month, year } = req.params;

    // calculate total member contribution
    const users = await User.find();
    const totalBudget = users.reduce((sum, u) => sum + u.monthlyContribution, 0);

    // calculate monthly expenses
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 0, 23, 59, 59);
    const expenses = await Expense.find({ date: { $gte: start, $lte: end } });
    const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);

    // save budget record if not already saved
    let budget = await MonthlyBudget.findOne({ month, year });
    if (!budget) {
      budget = await MonthlyBudget.create({ month, year, totalBudget });
    }

    res.json({
      month,
      year,
      totalBudget,
      totalSpent,
      remaining: totalBudget - totalSpent,
      expenses
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
