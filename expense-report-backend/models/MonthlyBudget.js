import mongoose from "mongoose";

const monthlyBudgetSchema = new mongoose.Schema({
  month: { type: Number, required: true }, // 1-Jan, 2-Feb ...
  year: { type: Number, required: true },
  totalBudget: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});

const MonthlyBudget = mongoose.model("MonthlyBudget", monthlyBudgetSchema);
export default MonthlyBudget;
