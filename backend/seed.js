const mongoose = require('mongoose');
const Student = require('./models/Student');
const Parent = require('./models/Parent');
const config = require('./config');

// Sample data
const sampleStudents = [
  {
    studentId: 'STU001',
    name: 'Rahul Sharma',
    class: '10A',
    balance: 500,
    parentId: 'PAR001'
  },
  {
    studentId: 'STU002',
    name: 'Priya Patel',
    class: '9B',
    balance: 750,
    parentId: 'PAR002'
  },
  {
    studentId: 'STU003',
    name: 'Arjun Singh',
    class: '11C',
    balance: 300,
    parentId: 'PAR001'
  }
];

const sampleParents = [
  {
    parentId: 'PAR001',
    name: 'Rajesh Sharma',
    email: 'rajesh.sharma@email.com',
    children: ['STU001', 'STU003']
  },
  {
    parentId: 'PAR002',
    name: 'Sunita Patel',
    email: 'sunita.patel@email.com',
    children: ['STU002']
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(config.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Student.deleteMany({});
    await Parent.deleteMany({});
    console.log('Cleared existing data');

    // Insert sample data
    await Student.insertMany(sampleStudents);
    await Parent.insertMany(sampleParents);
    console.log('Sample data inserted successfully');

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
