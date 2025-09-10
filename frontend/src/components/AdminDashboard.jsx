import { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const AdminDashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    setLoading(true);
    try {
      const [transactionsRes, studentsRes, statsRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/admin/transactions`),
        axios.get(`${API_BASE_URL}/admin/students`),
        axios.get(`${API_BASE_URL}/admin/stats`)
      ]);
      
      setTransactions(transactionsRes.data);
      setStudents(studentsRes.data);
      setStats(statsRes.data);
    } catch (error) {
      setMessage('Error loading data: ' + error.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="dashboard">
        <h2>School Admin Dashboard</h2>
        <div className="loading">Loading data...</div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <h2>School Admin Dashboard</h2>
      
      {message && (
        <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
          {message}
        </div>
      )}

      {/* Statistics Cards */}
      {stats && (
        <div className="stats-grid">
          <div className="stat-card">
            <h4>Total Students</h4>
            <div className="stat-number">{stats.totalStudents}</div>
          </div>
          <div className="stat-card">
            <h4>Total Transactions</h4>
            <div className="stat-number">{stats.totalTransactions}</div>
          </div>
          <div className="stat-card">
            <h4>Total Balance</h4>
            <div className="stat-number">{formatCurrency(stats.totalBalance)}</div>
          </div>
          <div className="stat-card">
            <h4>Credit Transactions</h4>
            <div className="stat-number">{stats.creditTransactions}</div>
          </div>
          <div className="stat-card">
            <h4>Debit Transactions</h4>
            <div className="stat-number">{stats.debitTransactions}</div>
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>
        {/* Students Overview */}
        <div>
          <h3>Students Overview</h3>
          {students.length === 0 ? (
            <p>No students found.</p>
          ) : (
            <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Student ID</th>
                    <th>Name</th>
                    <th>Class</th>
                    <th>Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map(student => (
                    <tr key={student.studentId}>
                      <td>{student.studentId}</td>
                      <td>{student.name}</td>
                      <td>{student.class}</td>
                      <td className={student.balance > 0 ? 'credit' : 'debit'}>
                        {formatCurrency(student.balance)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Recent Transactions */}
        <div>
          <h3>Recent Transactions</h3>
          {transactions.length === 0 ? (
            <p>No transactions found.</p>
          ) : (
            <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
              {transactions.slice(0, 15).map(transaction => (
                <div key={transaction.transactionId} style={{ 
                  padding: '1rem', 
                  marginBottom: '0.5rem', 
                  backgroundColor: '#f8f9fa', 
                  borderRadius: '4px',
                  borderLeft: `4px solid ${transaction.type === 'credit' ? '#27ae60' : '#e74c3c'}`
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <strong>{transaction.studentName}</strong>
                      <br />
                      <small>{transaction.description}</small>
                      <br />
                      <small style={{ color: '#7f8c8d' }}>
                        {new Date(transaction.timestamp).toLocaleString()}
                      </small>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span className={transaction.type === 'credit' ? 'credit' : 'debit'}>
                        {transaction.type === 'credit' ? '+' : '-'}{formatCurrency(transaction.amount)}
                      </span>
                      <br />
                      <small>Balance: {formatCurrency(transaction.balanceAfter)}</small>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* All Transactions Table */}
      <div style={{ marginTop: '2rem' }}>
        <h3>All Transactions</h3>
        <div style={{ marginBottom: '1rem' }}>
          <button onClick={loadAllData} className="btn btn-secondary">
            Refresh Data
          </button>
        </div>
        
        {transactions.length === 0 ? (
          <p>No transactions found.</p>
        ) : (
          <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Date & Time</th>
                  <th>Student ID</th>
                  <th>Student Name</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Description</th>
                  <th>Balance After</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map(transaction => (
                  <tr key={transaction.transactionId}>
                    <td>{new Date(transaction.timestamp).toLocaleString()}</td>
                    <td>{transaction.studentId}</td>
                    <td>{transaction.studentName}</td>
                    <td>
                      <span className={transaction.type === 'credit' ? 'credit' : 'debit'}>
                        {transaction.type.toUpperCase()}
                      </span>
                    </td>
                    <td>{formatCurrency(transaction.amount)}</td>
                    <td>{transaction.description}</td>
                    <td>{formatCurrency(transaction.balanceAfter)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Transaction Summary */}
      {stats && (
        <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#ecf0f1', borderRadius: '8px' }}>
          <h3>Transaction Summary</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
            <div>
              <strong>Total Credit Amount:</strong>
              <br />
              <span className="credit">
                {formatCurrency(transactions
                  .filter(t => t.type === 'credit')
                  .reduce((sum, t) => sum + t.amount, 0)
                )}
              </span>
            </div>
            <div>
              <strong>Total Debit Amount:</strong>
              <br />
              <span className="debit">
                {formatCurrency(transactions
                  .filter(t => t.type === 'debit')
                  .reduce((sum, t) => sum + t.amount, 0)
                )}
              </span>
            </div>
            <div>
              <strong>Net Transaction Value:</strong>
              <br />
              <span className={stats.totalBalance >= 0 ? 'credit' : 'debit'}>
                {formatCurrency(stats.totalBalance)}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
