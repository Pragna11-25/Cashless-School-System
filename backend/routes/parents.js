const express = require('express');
const router = express.Router();
const Parent = require('../models/Parent');
const Student = require('../models/Student');
const Transaction = require('../models/Transaction');

// Get parent by ID
router.get('/:parentId', async (req, res) => {
  try {
    const parent = await Parent.findOne({ parentId: req.params.parentId });
    if (!parent) {
      return res.status(404).json({ message: 'Parent not found' });
    }
    res.json(parent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get parent's children
router.get('/:parentId/children', async (req, res) => {
  try {
    const parent = await Parent.findOne({ parentId: req.params.parentId });
    if (!parent) {
      return res.status(404).json({ message: 'Parent not found' });
    }

    const children = await Student.find({ studentId: { $in: parent.children } });
    res.json(children);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add money to student account
router.post('/:parentId/add-money', async (req, res) => {
  try {
    const { studentId, amount, description } = req.body;
    
    if (!amount || amount <= 0) {
      return res.status(400).json({ message: 'Invalid amount' });
    }

    // Verify parent has access to this student
    const parent = await Parent.findOne({ parentId: req.params.parentId });
    if (!parent) {
      return res.status(404).json({ message: 'Parent not found' });
    }

    if (!parent.children.includes(studentId)) {
      return res.status(403).json({ message: 'Access denied to this student' });
    }

    const student = await Student.findOne({ studentId });
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Update student balance
    student.balance += amount;
    await student.save();

    // Create transaction record
    const transaction = new Transaction({
      transactionId: `TXN_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      studentId: student.studentId,
      studentName: student.name,
      type: 'credit',
      amount: amount,
      description: description || 'Money added by parent',
      balanceAfter: student.balance
    });
    await transaction.save();

    res.json({ 
      message: 'Money added successfully',
      newBalance: student.balance,
      transaction: transaction
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all transactions for parent's children
router.get('/:parentId/transactions', async (req, res) => {
  try {
    const parent = await Parent.findOne({ parentId: req.params.parentId });
    if (!parent) {
      return res.status(404).json({ message: 'Parent not found' });
    }

    const transactions = await Transaction.find({ studentId: { $in: parent.children } })
      .sort({ timestamp: -1 });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
