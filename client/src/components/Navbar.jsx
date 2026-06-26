import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  // Handle logout
  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/login');
  };

  // Toggle mobile navigation menu
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Brand Logo */}
        <Link to="/" className="nav-logo" onClick={() => setIsOpen(false)}>
          <span className="logo-icon">JH</span>
          <span className="logo-text">JobHub</span>
        </Link>

        {/* Mobile Hamburger Menu Icon */}
        <button className="nav-toggle" onClick={toggleMenu} aria-label="Toggle navigation">
          <span className={`bar ${isOpen ? 'open' : ''}`}></span>
          <span className={`bar ${isOpen ? 'open' : ''}`}></span>
          <span className={`bar ${isOpen ? 'open' : ''}`}></span>
        </button>

        {/* Navigation Links */}
        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <Link to="/" className="nav-link" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/browse" className="nav-link" onClick={() => setIsOpen(false)}>Browse Jobs</Link>
          <Link to="/about" className="nav-link" onClick={() => setIsOpen(false)}>About</Link>

          {/* Conditional links based on User Authentication and Roles */}
          {isAuthenticated ? (
            <>
              {/* Recruiter-only links */}
              {user.role === 'recruiter' && (
                <>
                  <Link to="/dashboard" className="nav-link" onClick={() => setIsOpen(false)}>Dashboard</Link>
                  <Link to="/add-job" className="nav-link" onClick={() => setIsOpen(false)}>Post a Job</Link>
                </>
              )}

              {/* Candidate-only links */}
              {user.role === 'candidate' && (
                <Link to="/saved" className="nav-link" onClick={() => setIsOpen(false)}>Saved Jobs</Link>
              )}

              <span className="nav-welcome">
                Hi, <strong>{user.name}</strong> ({user.role})
              </span>
              
              <button className="btn btn-outline nav-logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <div className="nav-auth-buttons">
              <Link to="/login" className="btn btn-outline" onClick={() => setIsOpen(false)}>Login</Link>
              <Link to="/register" className="btn btn-primary" onClick={() => setIsOpen(false)}>Register</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
