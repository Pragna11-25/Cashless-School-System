import { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const ParentDashboard = () => {
  const [parentId, setParentId] = useState('PAR001'); // Default for demo
  const [children, setChildren] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [selectedChild, setSelectedChild] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadChildren();
    loadTransactions();
  }, [parentId]);

  const loadChildren = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/parents/${parentId}/children`);
      setChildren(response.data);
      if (response.data.length > 0) {
        setSelectedChild(response.data[0].studentId);
      }
    } catch (error) {
      setMessage('Error loading children: ' + error.response?.data?.message);
    }
  };

  const loadTransactions = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/parents/${parentId}/transactions`);
      setTransactions(response.data);
    } catch (error) {
      setMessage('Error loading transactions: ' + error.response?.data?.message);
    }
  };

  const handleAddMoney = async (e) => {
    e.preventDefault();
    if (!selectedChild || !amount) {
      setMessage('Please select a child and enter amount');
      return;
    }

    setLoading(true);
    try {
      await axios.post(`${API_BASE_URL}/parents/${parentId}/add-money`, {
        studentId: selectedChild,
        amount: parseFloat(amount),
        description: description || 'Money added by parent'
      });
      
      setMessage('Money added successfully!');
      setAmount('');
      setDescription('');
      loadChildren();
      loadTransactions();
    } catch (error) {
      setMessage('Error adding money: ' + error.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <h2>Parent Dashboard</h2>
      
      <div className="form-group">
        <label>Parent ID:</label>
        <input
          type="text"
          value={parentId}
          onChange={(e) => setParentId(e.target.value)}
          placeholder="Enter Parent ID"
        />
      </div>

      {message && (
        <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
          {message}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>
        {/* Add Money Section */}
        <div>
          <h3>Add Money to Student Account</h3>
          <form onSubmit={handleAddMoney}>
            <div className="form-group">
              <label>Select Child:</label>
              <select
                value={selectedChild}
                onChange={(e) => setSelectedChild(e.target.value)}
                required
              >
                <option value="">Select a child</option>
                {children.map(child => (
                  <option key={child.studentId} value={child.studentId}>
                    {child.name} (Class: {child.class}) - Balance: ₹{child.balance}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Amount (₹):</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount"
                min="1"
                step="0.01"
                required
              />
            </div>

            <div className="form-group">
              <label>Description (Optional):</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g., Monthly allowance"
              />
            </div>

            <button type="submit" className="btn" disabled={loading}>
              {loading ? 'Adding...' : 'Add Money'}
            </button>
          </form>
        </div>

        {/* Children List */}
        <div>
          <h3>Your Children</h3>
          {children.length === 0 ? (
            <p>No children found for this parent ID.</p>
          ) : (
            <div>
              {children.map(child => (
                <div key={child.studentId} className="balance-display" style={{ marginBottom: '1rem' }}>
                  <h4>{child.name}</h4>
                  <p>Student ID: {child.studentId}</p>
                  <p>Class: {child.class}</p>
                  <div className="balance-amount">₹{child.balance}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Transaction History */}
      <div style={{ marginTop: '2rem' }}>
        <h3>Transaction History</h3>
        {transactions.length === 0 ? (
          <p>No transactions found.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Student</th>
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
                  <td>{transaction.studentName}</td>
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
        )}
      </div>
    </div>
  );
};

export default ParentDashboard;
