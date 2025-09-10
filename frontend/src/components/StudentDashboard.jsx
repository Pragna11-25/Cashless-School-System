import { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const StudentDashboard = () => {
  const [studentId, setStudentId] = useState('STU001'); // Default for demo
  const [student, setStudent] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [spendAmount, setSpendAmount] = useState('');
  const [spendDescription, setSpendDescription] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (studentId) {
      loadStudentData();
      loadTransactions();
    }
  }, [studentId]);

  const loadStudentData = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/students/${studentId}`);
      setStudent(response.data);
    } catch (error) {
      setMessage('Error loading student data: ' + error.response?.data?.message);
    }
  };

  const loadTransactions = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/students/${studentId}/transactions`);
      setTransactions(response.data);
    } catch (error) {
      setMessage('Error loading transactions: ' + error.response?.data?.message);
    }
  };

  const handleSpendMoney = async (e) => {
    e.preventDefault();
    if (!spendAmount) {
      setMessage('Please enter amount to spend');
      return;
    }

    const amount = parseFloat(spendAmount);
    if (amount <= 0) {
      setMessage('Please enter a valid amount');
      return;
    }

    if (student && student.balance < amount) {
      setMessage('Insufficient balance');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/students/${studentId}/spend`, {
        amount: amount,
        description: spendDescription || 'Purchase'
      });
      
      setMessage('Purchase successful!');
      setSpendAmount('');
      setSpendDescription('');
      loadStudentData();
      loadTransactions();
    } catch (error) {
      setMessage('Error making purchase: ' + error.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <h2>Student Dashboard</h2>
      
      <div className="form-group">
        <label>Student ID:</label>
        <input
          type="text"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          placeholder="Enter Student ID"
        />
      </div>

      {message && (
        <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
          {message}
        </div>
      )}

      {student && (
        <div className="balance-display">
          <h3>Welcome, {student.name}!</h3>
          <p>Student ID: {student.studentId} | Class: {student.class}</p>
          <div className="balance-amount">₹{student.balance}</div>
          <p>Available Balance</p>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>
        {/* Spend Money Section */}
        <div>
          <h3>Make a Purchase</h3>
          <form onSubmit={handleSpendMoney}>
            <div className="form-group">
              <label>Amount to Spend (₹):</label>
              <input
                type="number"
                value={spendAmount}
                onChange={(e) => setSpendAmount(e.target.value)}
                placeholder="Enter amount"
                min="0.01"
                step="0.01"
                required
              />
            </div>

            <div className="form-group">
              <label>Description:</label>
              <select
                value={spendDescription}
                onChange={(e) => setSpendDescription(e.target.value)}
                required
              >
                <option value="">Select purchase type</option>
                <option value="Canteen - Lunch">Canteen - Lunch</option>
                <option value="Canteen - Snacks">Canteen - Snacks</option>
                <option value="Canteen - Beverages">Canteen - Beverages</option>
                <option value="Textbook Purchase">Textbook Purchase</option>
                <option value="Stationery">Stationery</option>
                <option value="Bus Service">Bus Service</option>
                <option value="Enrichment Class">Enrichment Class</option>
                <option value="Library Fine">Library Fine</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <button type="submit" className="btn" disabled={loading || !student}>
              {loading ? 'Processing...' : 'Make Purchase'}
            </button>
          </form>

          {student && (
            <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
              <h4>Quick Purchase Options:</h4>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={() => {
                    setSpendAmount('50');
                    setSpendDescription('Canteen - Lunch');
                  }}
                >
                  Lunch (₹50)
                </button>
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={() => {
                    setSpendAmount('25');
                    setSpendDescription('Canteen - Snacks');
                  }}
                >
                  Snacks (₹25)
                </button>
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={() => {
                    setSpendAmount('15');
                    setSpendDescription('Canteen - Beverages');
                  }}
                >
                  Beverage (₹15)
                </button>
              </div>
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
              {transactions.slice(0, 10).map(transaction => (
                <div key={transaction.transactionId} style={{ 
                  padding: '1rem', 
                  marginBottom: '0.5rem', 
                  backgroundColor: '#f8f9fa', 
                  borderRadius: '4px',
                  borderLeft: `4px solid ${transaction.type === 'credit' ? '#27ae60' : '#e74c3c'}`
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <strong>{transaction.description}</strong>
                      <br />
                      <small>{new Date(transaction.timestamp).toLocaleDateString()}</small>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span className={transaction.type === 'credit' ? 'credit' : 'debit'}>
                        {transaction.type === 'credit' ? '+' : '-'}₹{transaction.amount}
                      </span>
                      <br />
                      <small>Balance: ₹{transaction.balanceAfter}</small>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Full Transaction History */}
      {transactions.length > 0 && (
        <div style={{ marginTop: '2rem' }}>
          <h3>All Transactions</h3>
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Description</th>
                <th>Balance After</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(transaction => (
                <tr key={transaction.transactionId}>
                  <td>{new Date(transaction.timestamp).toLocaleDateString()}</td>
                  <td>
                    <span className={transaction.type === 'credit' ? 'credit' : 'debit'}>
                      {transaction.type.toUpperCase()}
                    </span>
                  </td>
                  <td>₹{transaction.amount}</td>
                  <td>{transaction.description}</td>
                  <td>₹{transaction.balanceAfter}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
