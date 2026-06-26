import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="not-found-page container page-padding text-center">
      <div className="not-found-card card">
        {/* Custom Modern 404 SVG Illustration */}
        <svg 
          viewBox="0 0 800 400" 
          width="100%" 
          height="300" 
          className="not-found-svg"
          aria-hidden="true"
        >
          {/* Background circles */}
          <circle cx="400" cy="200" r="150" fill="#f0f4f8" />
          <circle cx="400" cy="200" r="100" fill="#e1ecf4" />
          
          {/* Main 404 Text */}
          <text 
            x="400" 
            y="220" 
            textAnchor="middle" 
            fontSize="120" 
            fontWeight="bold" 
            fill="#0a66c2" 
            fontFamily="'Inter', sans-serif"
          >
            404
          </text>
          
          {/* Styled search glass vector */}
          <g transform="translate(480, 200)">
            <circle cx="0" cy="0" r="30" fill="none" stroke="#0073b1" strokeWidth="12" />
            <line x1="21" y1="21" x2="50" y2="50" stroke="#0073b1" strokeWidth="12" strokeLinecap="round" />
          </g>

          {/* Sparkles / decorative details */}
          <path d="M 280,120 L 290,130 M 290,120 L 280,130" stroke="#0a66c2" strokeWidth="4" strokeLinecap="round" />
          <path d="M 520,110 L 530,120 M 530,110 L 520,120" stroke="#0a66c2" strokeWidth="4" strokeLinecap="round" />
          <path d="M 230,220 L 240,230 M 240,220 L 230,230" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
        </svg>

        <h1 className="not-found-title">404 - Page Not Found</h1>
        <p className="not-found-description">
          Oops! The page you are looking for doesn't exist or has been moved. Let's get you back on track to find your dream job.
        </p>

        <div className="not-found-actions">
          <Link to="/" className="btn btn-primary btn-lg">
            Go Back Home
          </Link>
          <Link to="/browse" className="btn btn-outline btn-lg ml-10">
            Browse Jobs
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
