import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminLogin from './pages/AdminLogin';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import { getToken, getUserRole, removeToken, removeUserRole } from './utils/auth';
import './App.css';

function App() {
  const [userRole, setUserRole] = useState(getUserRole() || null);

  useEffect(() => {
    // Check if token exists on mount
    if (getToken() && !userRole) {
      const role = getUserRole();
      if (role) {
        setUserRole(role);
      } else {
        removeToken();
      }
    }
  }, [userRole]);

  const handleLoginSuccess = (role) => {
    setUserRole(role);
  };

  const handleLogout = () => {
    removeToken();
    removeUserRole();
    setUserRole(null);
  };

  // Protected Route Component
  const ProtectedRoute = ({ element, requiredRole }) => {
    if (!getToken()) {
      return <Navigate to="/login" />;
    }
    if (requiredRole && userRole !== requiredRole) {
      return <Navigate to="/" />;
    }
    return element;
  };

  return (
    <Router>
      <Navbar userRole={userRole} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/login"
          element={userRole ? <Navigate to="/user-dashboard" /> : <Login onLoginSuccess={handleLoginSuccess} />}
        />
        <Route
          path="/signup"
          element={userRole ? <Navigate to="/user-dashboard" /> : <Signup onLoginSuccess={handleLoginSuccess} />}
        />
        <Route
          path="/admin-login"
          element={userRole ? <Navigate to="/admin-dashboard" /> : <AdminLogin onLoginSuccess={handleLoginSuccess} />}
        />
        <Route path="/admin" element={<Navigate to="/admin-login" />} />
        <Route
          path="/user-dashboard"
          element={<ProtectedRoute element={<UserDashboard />} requiredRole="user" />}
        />
        <Route
          path="/admin-dashboard"
          element={<ProtectedRoute element={<AdminDashboard />} requiredRole="admin" />}
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
