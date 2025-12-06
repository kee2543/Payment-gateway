import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Payment from './pages/Payment';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (token) {
      fetchUser();
    }
  }, [token]);

  const fetchUser = async () => {
    try {
      const response = await fetch('/api/auth/me', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setUser(data.data.user);
      } else {
        handleLogout();
      }
    } catch (error) {
      console.error('Failed to fetch user:', error);
    }
  };

  const handleLogin = (newToken) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  return (
    <div className="container">
      {token && (
        <div className="header">
          <nav className="nav">
            <h2>💳 Payment Gateway</h2>
            <ul className="nav-links">
              <li><Link to="/" className="nav-link">Home</Link></li>
              {user && <li style={{color: '#667eea'}}>Welcome, {user.name}!</li>}
              <li>
                <button onClick={handleLogout} className="btn btn-secondary">
                  Logout
                </button>
              </li>
            </ul>
          </nav>
        </div>
      )}

      <Routes>
        <Route
          path="/login"
          element={token ? <Navigate to="/" /> : <Login onLogin={handleLogin} />}
        />
        <Route
          path="/register"
          element={token ? <Navigate to="/" /> : <Register onLogin={handleLogin} />}
        />
        <Route
          path="/"
          element={token ? <Home token={token} /> : <Navigate to="/login" />}
        />
        <Route
          path="/payment"
          element={token ? <Payment token={token} user={user} /> : <Navigate to="/login" />}
        />
      </Routes>
    </div>
  );
}

export default App;
