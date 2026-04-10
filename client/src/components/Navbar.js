import React from 'react';
import '../styles/Navbar.css';
import { logout } from '../utils/auth';

const Navbar = ({ userRole, onLogout }) => {
  const handleLogout = () => {
    logout();
    onLogout();
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">📚 Study Platform</div>
        <div className="navbar-links">
          {userRole === 'admin' ? (
            <>
              <span className="navbar-user">Admin Dashboard</span>
              <button className="btn-logout" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : userRole === 'user' ? (
            <>
              <span className="navbar-user">User Dashboard</span>
              <button className="btn-logout" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <a href="/">Home</a>
              <a href="/login">Login</a>
              <a href="/signup">Signup</a>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
