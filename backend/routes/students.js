const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const Transaction = require('../models/Transaction');

// Get student by ID
router.get('/:studentId', async (req, res) => {
  try {
    const student = await Student.findOne({ studentId: req.params.studentId });
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get student balance
router.get('/:studentId/balance', async (req, res) => {
  try {
    const student = await Student.findOne({ studentId: req.params.studentId });
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json({ balance: student.balance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Spend money (debit transaction)
router.post('/:studentId/spend', async (req, res) => {
  try {
    const { amount, description } = req.body;
    
    if (!amount || amount <= 0) {
      return res.status(400).json({ message: 'Invalid amount' });
    }

    const student = await Student.findOne({ studentId: req.params.studentId });
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    if (student.balance < amount) {
      return res.status(400).json({ message: 'Insufficient balance' });
    }

    // Update student balance
    student.balance -= amount;
    await student.save();

    // Create transaction record
    const transaction = new Transaction({
      transactionId: `TXN_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      studentId: student.studentId,
      studentName: student.name,
      type: 'debit',
      amount: amount,
      description: description || 'Purchase',
      balanceAfter: student.balance
    });
    await transaction.save();

    res.json({ 
      message: 'Transaction successful',
      newBalance: student.balance,
      transaction: transaction
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get student transactions
router.get('/:studentId/transactions', async (req, res) => {
  try {
    const transactions = await Transaction.find({ studentId: req.params.studentId })
      .sort({ timestamp: -1 });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
