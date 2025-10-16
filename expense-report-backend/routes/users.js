// routes/users.js
import express from 'express';
import User from '../models/User.js';

const router = express.Router();

// Add User
router.post('/', async (req, res) => {
  const { name, monthlyContribution } = req.body;

  if (!name || !monthlyContribution) {
    return res.status(400).json({ error: "Name and contribution are required" });
  }

  try {
    const user = await User.create({ name, monthlyContribution });
    return res.status(201).json(user);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// Get All Users
router.get('/', async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    return res.json(users);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// ✅ Update User
router.put('/:id', async (req, res) => {
  const { name, monthlyContribution } = req.body;

  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { name, monthlyContribution },
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    return res.json(user);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// ✅ Delete User
router.delete('/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    return res.json({ message: "User deleted successfully", _id: req.params.id });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;
