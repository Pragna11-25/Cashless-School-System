# Cashless School System

A basic web application that allows parents to add money to student accounts, students to make digital purchases, and school administrators to track all transactions.

## Features

- **Parent Dashboard**: Add money to student accounts and view transaction history
- **Student Dashboard**: View balance and make purchases (canteen, textbooks, etc.)
- **Admin Dashboard**: Track all student transactions and view system statistics

## Tech Stack

- **Frontend**: React with Vite
- **Backend**: Node.js with Express
- **Database**: MongoDB
- **Styling**: Basic CSS (no external UI libraries)

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn

## Installation & Setup

### 1. Clone and Install Dependencies

```bash
# Install root dependencies
npm install

# Install all dependencies (backend + frontend)
npm run install-all
```

### 2. Database Setup

Make sure MongoDB is running on your system:

```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas (cloud)
# Update the connection string in backend/config.js
```

### 3. Seed Sample Data

```bash
cd backend
node seed.js
```

This will create sample students and parents:
- **Students**: STU001 (Rahul), STU002 (Priya), STU003 (Arjun)
- **Parents**: PAR001 (Rajesh - has Rahul & Arjun), PAR002 (Sunita - has Priya)

### 4. Start the Application

```bash
# Start both backend and frontend
npm run dev

# Or start individually:
# Backend only: npm run server
# Frontend only: npm run client
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## Usage

### Parent Dashboard
1. Enter Parent ID: `PAR001` or `PAR002`
2. Select a child from the dropdown
3. Add money to their account
4. View transaction history

### Student Dashboard
1. Enter Student ID: `STU001`, `STU002`, or `STU003`
2. View current balance
3. Make purchases using quick buttons or custom amounts
4. View transaction history

### Admin Dashboard
1. View system statistics
2. Monitor all student transactions
3. Track total balances and transaction counts

## API Endpoints

### Students
- `GET /api/students/:studentId` - Get student details
- `GET /api/students/:studentId/balance` - Get student balance
- `POST /api/students/:studentId/spend` - Make a purchase
- `GET /api/students/:studentId/transactions` - Get student transactions

### Parents
- `GET /api/parents/:parentId` - Get parent details
- `GET /api/parents/:parentId/children` - Get parent's children
- `POST /api/parents/:parentId/add-money` - Add money to student account
- `GET /api/parents/:parentId/transactions` - Get all children's transactions

### Admin
- `GET /api/admin/transactions` - Get all transactions
- `GET /api/admin/students` - Get all students
- `GET /api/admin/stats` - Get system statistics

## Sample Data

The seed script creates the following sample data:

**Students:**
- STU001: Rahul Sharma (Class 10A) - Balance: ₹500
- STU002: Priya Patel (Class 9B) - Balance: ₹750
- STU003: Arjun Singh (Class 11C) - Balance: ₹300

**Parents:**
- PAR001: Rajesh Sharma (children: STU001, STU003)
- PAR002: Sunita Patel (children: STU002)

## Project Structure

```
cashless-school-system/
├── backend/
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── config.js        # Configuration
│   ├── server.js        # Express server
│   └── seed.js          # Sample data
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── App.jsx      # Main app component
│   │   └── App.css      # Styles
│   └── package.json
└── package.json         # Root package.json
```

## Notes

- This is a basic implementation for demonstration purposes
- No authentication or security features are included
- All data is stored in MongoDB
- The UI uses basic styling without external libraries
- Focus is on core functionality: add balance, spend balance, track transactions
