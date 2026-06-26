import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h3>JobHub</h3>
          <p>Connecting top candidates with leading recruiters worldwide. Built for professional opportunities.</p>
        </div>
        
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/browse">Browse Jobs</Link></li>
            <li><Link to="/about">About Us</Link></li>
          </ul>
        </div>
        
        <div className="footer-contact">
          <h4>Contact Info</h4>
          <p>Email: support@jobhub.com</p>
          <p>Phone: +1 (555) 019-2834</p>
          <p>Location: New York, USA</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {currentYear} JobHub. All rights reserved. LinkedIn-inspired portal.</p>
      </div>
    </footer>
  );
};

export default Footer;
