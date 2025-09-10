# Cashless School System - Low Level Design

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                           CASHLESS SCHOOL SYSTEM                                │
├─────────────────────────────────────────────────────────────────────────────────┤
│                                                                                 │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐            │
│  │   PARENT        │    │   STUDENT       │    │   ADMIN         │            │
│  │   DASHBOARD     │    │   DASHBOARD     │    │   DASHBOARD     │            │
│  │                 │    │                 │    │                 │            │
│  │ • Add Money     │    │ • View Balance  │    │ • View All      │            │
│  │ • View History  │    │ • Make Purchase │    │   Transactions  │            │
│  │ • Select Child  │    │ • Quick Buy     │    │ • Statistics    │            │
│  └─────────────────┘    └─────────────────┘    └─────────────────┘            │
│           │                       │                       │                   │
│           └───────────────────────┼───────────────────────┘                   │
│                                   │                                           │
│  ┌─────────────────────────────────────────────────────────────────────────┐  │
│  │                        REACT FRONTEND (Vite)                           │  │
│  │                                                                         │  │
│  │  ┌─────────────────────────────────────────────────────────────────┐   │  │
│  │  │                    App.jsx (Main Router)                        │   │  │
│  │  │                                                                 │   │  │
│  │  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐             │   │  │
│  │  │  │ParentDashboard│  │StudentDashboard│  │AdminDashboard │             │   │  │
│  │  │  │             │  │             │  │             │             │   │  │
│  │  │  │• Form State │  │• Balance    │  │• Stats      │             │   │  │
│  │  │  │• API Calls  │  │• Purchase   │  │• Tables     │             │   │  │
│  │  │  │• Validation │  │• History    │  │• Filters    │             │   │  │
│  │  │  └─────────────┘  └─────────────┘  └─────────────┘             │   │  │
│  │  └─────────────────────────────────────────────────────────────────┘   │  │
│  └─────────────────────────────────────────────────────────────────────────┘  │
│                                   │                                           │
│                                   │ HTTP/REST API Calls                       │
│                                   │                                           │
│  ┌─────────────────────────────────────────────────────────────────────────┐  │
│  │                        EXPRESS.JS BACKEND                              │  │
│  │                                                                         │  │
│  │  ┌─────────────────────────────────────────────────────────────────┐   │  │
│  │  │                    server.js (Entry Point)                      │   │  │
│  │  │                                                                 │   │  │
│  │  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐             │   │  │
│  │  │  │   CORS      │  │   JSON      │  │   Routes    │             │   │  │
│  │  │  │ Middleware  │  │ Middleware  │  │ Middleware  │             │   │  │
│  │  │  └─────────────┘  └─────────────┘  └─────────────┘             │   │  │
│  │  └─────────────────────────────────────────────────────────────────┘   │  │
│  │                                   │                                   │  │
│  │  ┌─────────────────────────────────────────────────────────────────┐   │  │
│  │  │                        API ROUTES                               │   │  │
│  │  │                                                                 │   │  │
│  │  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐             │   │  │
│  │  │  │/api/students│  │/api/parents │  │/api/admin   │             │   │  │
│  │  │  │             │  │             │  │             │             │   │  │
│  │  │  │• GET /:id   │  │• GET /:id   │  │• GET /stats │             │   │  │
│  │  │  │• POST /spend│  │• POST /add  │  │• GET /trans │             │   │  │
│  │  │  │• GET /trans │  │• GET /kids  │  │• GET /studs │             │   │  │
│  │  │  └─────────────┘  └─────────────┘  └─────────────┘             │   │  │
│  │  └─────────────────────────────────────────────────────────────────┘   │  │
│  └─────────────────────────────────────────────────────────────────────────┘  │
│                                   │                                           │
│                                   │ Mongoose ODM                              │
│                                   │                                           │
│  ┌─────────────────────────────────────────────────────────────────────────┐  │
│  │                        MONGODB DATABASE                                │  │
│  │                                                                         │  │
│  │  ┌─────────────────────────────────────────────────────────────────┐   │  │
│  │  │                    COLLECTIONS                                  │   │  │
│  │  │                                                                 │   │  │
│  │  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐             │   │  │
│  │  │  │  students   │  │   parents   │  │transactions │             │   │  │
│  │  │  │             │  │             │  │             │             │   │  │
│  │  │  │• studentId  │  │• parentId   │  │• transId    │             │   │  │
│  │  │  │• name       │  │• name       │  │• studentId  │             │   │  │
│  │  │  │• class      │  │• email      │  │• type       │             │   │  │
│  │  │  │• balance    │  │• children[] │  │• amount     │             │   │  │
│  │  │  │• parentId   │  │             │  │• desc       │             │   │  │
│  │  │  └─────────────┘  └─────────────┘  │• balance    │             │   │  │
│  │  │                                   │• timestamp  │             │   │  │
│  │  │                                   └─────────────┘             │   │  │
│  │  └─────────────────────────────────────────────────────────────────┘   │  │
│  └─────────────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────────┘
```

## Data Flow Diagrams

### 1. Parent Adding Money Flow

```
Parent Dashboard → API Call → Backend Route → Database Update → Transaction Log
      │                │           │              │                │
      │                │           │              │                │
   ┌──▼──┐         ┌───▼───┐   ┌───▼───┐      ┌───▼───┐        ┌───▼───┐
   │Form │────────▶│POST   │──▶│/api/  │─────▶│Update │───────▶│Create │
   │Data │         │/parents│   │parents│      │Student│        │Trans  │
   │     │         │/add-  │   │/add-  │      │Balance│        │Record │
   └─────┘         │money  │   │money  │      └───────┘        └───────┘
```

### 2. Student Making Purchase Flow

```
Student Dashboard → API Call → Backend Route → Database Update → Transaction Log
      │                │           │              │                │
      │                │           │              │                │
   ┌──▼──┐         ┌───▼───┐   ┌───▼───┐      ┌───▼───┐        ┌───▼───┐
   │Form │────────▶│POST   │──▶│/api/  │─────▶│Update │───────▶│Create │
   │Data │         │/students│  │students│     │Student│        │Trans  │
   │     │         │/spend  │   │/spend │      │Balance│        │Record │
   └─────┘         └───────┘   └───────┘      └───────┘        └───────┘
```

### 3. Admin Viewing Transactions Flow

```
Admin Dashboard → API Call → Backend Route → Database Query → Display Data
      │                │           │              │                │
      │                │           │              │                │
   ┌──▼──┐         ┌───▼───┐   ┌───▼───┐      ┌───▼───┐        ┌───▼───┐
   │Load │────────▶│GET    │──▶│/api/  │─────▶│Query  │───────▶│Render │
   │Data │         │/admin │   │admin  │      │All    │        │Tables │
   │     │         │/trans │   │/trans │      │Trans  │        │&Stats │
   └─────┘         └───────┘   └───────┘      └───────┘        └───────┘
```

## Database Schema Design

### Students Collection
```javascript
{
  _id: ObjectId,
  studentId: String (unique),     // "STU001"
  name: String,                   // "Rahul Sharma"
  class: String,                  // "10A"
  balance: Number,                // 500.00
  parentId: String,               // "PAR001"
  createdAt: Date,
  updatedAt: Date
}
```

### Parents Collection
```javascript
{
  _id: ObjectId,
  parentId: String (unique),      // "PAR001"
  name: String,                   // "Rajesh Sharma"
  email: String,                  // "rajesh@email.com"
  children: [String],             // ["STU001", "STU003"]
  createdAt: Date,
  updatedAt: Date
}
```

### Transactions Collection
```javascript
{
  _id: ObjectId,
  transactionId: String (unique), // "TXN_1234567890_abc123"
  studentId: String,              // "STU001"
  studentName: String,            // "Rahul Sharma"
  type: String,                   // "credit" | "debit"
  amount: Number,                 // 100.00
  description: String,            // "Money added by parent"
  balanceAfter: Number,           // 600.00
  timestamp: Date,
  createdAt: Date,
  updatedAt: Date
}
```

## API Endpoints Design

### Students API
```
GET    /api/students/:studentId           → Get student details
GET    /api/students/:studentId/balance   → Get student balance
POST   /api/students/:studentId/spend     → Make a purchase
GET    /api/students/:studentId/transactions → Get student transactions
```

### Parents API
```
GET    /api/parents/:parentId             → Get parent details
GET    /api/parents/:parentId/children    → Get parent's children
POST   /api/parents/:parentId/add-money   → Add money to student
GET    /api/parents/:parentId/transactions → Get all children's transactions
```

### Admin API
```
GET    /api/admin/transactions            → Get all transactions
GET    /api/admin/students                → Get all students
GET    /api/admin/stats                   → Get system statistics
```

### Transactions API
```
GET    /api/transactions                  → Get all transactions
GET    /api/transactions/:transactionId   → Get specific transaction
```

## Component Architecture

### Frontend Components
```
App.jsx (Main Router)
├── ParentDashboard.jsx
│   ├── Form State Management
│   ├── API Integration
│   ├── Children Selection
│   └── Transaction History
├── StudentDashboard.jsx
│   ├── Balance Display
│   ├── Purchase Form
│   ├── Quick Buy Buttons
│   └── Transaction History
└── AdminDashboard.jsx
    ├── Statistics Cards
    ├── Students Table
    ├── Transactions Table
    └── Real-time Updates
```

### Backend Architecture
```
server.js (Express Server)
├── Middleware
│   ├── CORS
│   ├── JSON Parser
│   └── Error Handling
├── Routes
│   ├── /api/students → students.js
│   ├── /api/parents → parents.js
│   ├── /api/admin → admin.js
│   └── /api/transactions → transactions.js
└── Models
    ├── Student.js
    ├── Parent.js
    └── Transaction.js
```

## Security Considerations

```
┌─────────────────────────────────────────────────────────────┐
│                    SECURITY LAYERS                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Frontend (React)                                           │
│  ├── Input Validation                                       │
│  ├── Form Sanitization                                      │
│  └── Error Handling                                         │
│                                                             │
│  Backend (Express)                                          │
│  ├── CORS Configuration                                     │
│  ├── Request Validation                                     │
│  ├── Error Handling                                         │
│  └── Data Sanitization                                      │
│                                                             │
│  Database (MongoDB)                                         │
│  ├── Schema Validation                                      │
│  ├── Unique Constraints                                     │
│  └── Data Integrity                                         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Performance Considerations

### Database Indexing
```javascript
// Recommended Indexes
db.students.createIndex({ "studentId": 1 }, { unique: true })
db.parents.createIndex({ "parentId": 1 }, { unique: true })
db.transactions.createIndex({ "transactionId": 1 }, { unique: true })
db.transactions.createIndex({ "studentId": 1, "timestamp": -1 })
db.transactions.createIndex({ "timestamp": -1 })
```

### Caching Strategy
```
┌─────────────────────────────────────────────────────────────┐
│                    CACHING LAYERS                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Frontend (React State)                                     │
│  ├── Component State                                        │
│  ├── Local Storage                                          │
│  └── Session Storage                                        │
│                                                             │
│  Backend (Future Enhancement)                               │
│  ├── Redis Cache                                            │
│  ├── Query Result Cache                                     │
│  └── Session Cache                                          │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Deployment Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    DEPLOYMENT VIEW                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Client Browser                                             │
│  ├── React App (Port 5173)                                 │
│  └── Static Assets                                          │
│                                                             │
│  Server (Node.js)                                           │
│  ├── Express API (Port 5000)                               │
│  ├── Static File Serving                                    │
│  └── Process Management                                     │
│                                                             │
│  Database (MongoDB)                                         │
│  ├── Local Instance                                         │
│  ├── MongoDB Atlas (Cloud)                                  │
│  └── Data Persistence                                       │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Error Handling Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    ERROR HANDLING                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Frontend Error                                             │
│  ├── Try-Catch Blocks                                       │
│  ├── Error Boundaries                                       │
│  └── User-Friendly Messages                                 │
│                                                             │
│  Backend Error                                              │
│  ├── Validation Errors                                      │
│  ├── Database Errors                                        │
│  ├── HTTP Status Codes                                      │
│  └── Error Logging                                          │
│                                                             │
│  Database Error                                             │
│  ├── Connection Errors                                      │
│  ├── Query Errors                                           │
│  └── Constraint Violations                                  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Future Enhancements

```
┌─────────────────────────────────────────────────────────────┐
│                FUTURE ENHANCEMENTS                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Authentication & Authorization                             │
│  ├── JWT Tokens                                             │
│  ├── Role-Based Access                                      │
│  └── Session Management                                     │
│                                                             │
│  Advanced Features                                          │
│  ├── Real-time Notifications                               │
│  ├── Email Alerts                                           │
│  ├── Transaction Limits                                     │
│  └── Audit Logs                                             │
│                                                             │
│  Performance Optimizations                                  │
│  ├── Database Indexing                                      │
│  ├── Query Optimization                                     │
│  ├── Caching Layer                                          │
│  └── Load Balancing                                         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```
