import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Monitor page scrolling to add background shadows
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

  // Check if link is active
  const isActive = (path) => {
    return location.pathname === path ? 'active-link' : '';
  };

  return (
    <nav className={`navbar-enhanced ${scrolled ? 'scrolled-shadow' : ''}`}>
      <div className="nav-container">
        {/* Brand Logo */}
        <Link to="/" className="nav-logo" onClick={() => setIsOpen(false)}>
          <span className="logo-icon">JH</span>
          <span className="logo-text">JobHub</span>
        </Link>

        {/* Mobile Hamburger Menu Icon */}
        <button 
          className="nav-toggle-enhanced" 
          onClick={toggleMenu} 
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          <span className={`bar ${isOpen ? 'open-top' : ''}`}></span>
          <span className={`bar ${isOpen ? 'open-mid' : ''}`}></span>
          <span className={`bar ${isOpen ? 'open-bot' : ''}`}></span>
        </button>

        {/* Navigation Links */}
        <div className={`nav-menu-enhanced ${isOpen ? 'active' : ''}`}>
          <Link to="/" className={`nav-link-item ${isActive('/')}`} onClick={() => setIsOpen(false)}>
            Home
          </Link>
          <Link to="/browse" className={`nav-link-item ${isActive('/browse')}`} onClick={() => setIsOpen(false)}>
            Browse Jobs
          </Link>
          <Link to="/about" className={`nav-link-item ${isActive('/about')}`} onClick={() => setIsOpen(false)}>
            About
          </Link>

          {/* Conditional links based on User Authentication and Roles */}
          {isAuthenticated ? (
            <>
              {/* Recruiter-only links */}
              {user.role === 'recruiter' && (
                <>
                  <Link to="/dashboard" className={`nav-link-item ${isActive('/dashboard')}`} onClick={() => setIsOpen(false)}>
                    Dashboard
                  </Link>
                  <Link to="/add-job" className={`nav-link-item ${isActive('/add-job')}`} onClick={() => setIsOpen(false)}>
                    Post a Job
                  </Link>
                </>
              )}

              {/* Candidate-only links */}
              {user.role === 'candidate' && (
                <Link to="/saved" className={`nav-link-item ${isActive('/saved')}`} onClick={() => setIsOpen(false)}>
                  Saved Jobs
                </Link>
              )}

              <span className="nav-welcome-enhanced">
                Hi, <strong>{user.name}</strong>
              </span>
              
              <button className="btn btn-outline btn-sm nav-logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <div className="nav-auth-buttons-enhanced">
              <Link to="/login" className="btn btn-outline btn-sm" onClick={() => setIsOpen(false)}>
                Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm" onClick={() => setIsOpen(false)}>
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
