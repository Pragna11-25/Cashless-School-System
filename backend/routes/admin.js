const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');
const Student = require('../models/Student');

// Get all transactions
router.get('/transactions', async (req, res) => {
  try {
    const transactions = await Transaction.find()
      .sort({ timestamp: -1 });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all students
router.get('/students', async (req, res) => {
  try {
    const students = await Student.find()
      .sort({ name: 1 });
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get transaction statistics
router.get('/stats', async (req, res) => {
  try {
    const totalTransactions = await Transaction.countDocuments();
    const totalStudents = await Student.countDocuments();
    const totalBalance = await Student.aggregate([
      { $group: { _id: null, total: { $sum: '$balance' } } }
    ]);

    const creditTransactions = await Transaction.countDocuments({ type: 'credit' });
    const debitTransactions = await Transaction.countDocuments({ type: 'debit' });

    res.json({
      totalTransactions,
      totalStudents,
      totalBalance: totalBalance[0]?.total || 0,
      creditTransactions,
      debitTransactions
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
