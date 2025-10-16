// routes/expenses.js
import express from 'express';
import Expense from '../models/Expense.js';
const router = express.Router();

router.post('/', async (req, res) => {
  const { name, amount, addedBy } = req.body;
  try {
    const expense = await Expense.create({ name, amount, addedBy, date: new Date() });
    res.status(201).json(expense);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get expenses by filters (month, week, year)
router.get('/', async (req, res) => {
  const { month, year } = req.query;
  let filter = {};
  if (month && year) {
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 0, 23, 59, 59);
    filter.date = { $gte: start, $lte: end };
  }
  const expenses = await Expense.find(filter);
  res.json(expenses);
});

// Edit Expense
router.put('/:id', async (req, res) => {
  const { name, amount } = req.body;
  const updated = await Expense.findByIdAndUpdate(req.params.id, { name, amount }, { new: true });
  res.json(updated);
});

// Delete Expense
router.delete('/:id', async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

export default router;
