import { useState } from 'react';
import './App.css';
import ParentDashboard from './components/ParentDashboard';
import StudentDashboard from './components/StudentDashboard';
import AdminDashboard from './components/AdminDashboard';

function App() {
  const [currentView, setCurrentView] = useState('home');

  const renderView = () => {
    switch (currentView) {
      case 'parent':
        return <ParentDashboard />;
      case 'student':
        return <StudentDashboard />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return (
          <div className="home">
            <h1>Cashless School System</h1>
            <p>Select your role to access the system:</p>
            <div className="role-buttons">
              <button onClick={() => setCurrentView('parent')} className="role-btn">
                Parent Dashboard
              </button>
              <button onClick={() => setCurrentView('student')} className="role-btn">
                Student Dashboard
              </button>
              <button onClick={() => setCurrentView('admin')} className="role-btn">
                School Admin Dashboard
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="App">
      <nav className="navbar">
        <h2>Cashless School System</h2>
        {currentView !== 'home' && (
          <button onClick={() => setCurrentView('home')} className="home-btn">
            Home
          </button>
        )}
      </nav>
      <main className="main-content">
        {renderView()}
      </main>
    </div>
  );
}

export default App;