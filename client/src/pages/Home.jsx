import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getJobs } from '../services/jobService';
import JobCard from '../components/JobCard';

const Home = () => {
  const [search, setSearch] = useState('');
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Search input submit handler
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/browse?search=${encodeURIComponent(search.trim())}`);
    } else {
      navigate('/browse');
    }
  };

  // Fetch recent jobs for the "Featured Jobs" section
  useEffect(() => {
    const fetchRecentJobs = async () => {
      try {
        setLoading(true);
        const res = await getJobs();
        // Take the first 3 latest jobs as featured
        setFeaturedJobs(res.data.slice(0, 3));
      } catch (err) {
        setError(err.message || 'Failed to load featured jobs');
      } finally {
        setLoading(false);
      }
    };

    fetchRecentJobs();
  }, []);

  return (
    <div className="home-page">
      {/* Redesigned Hero Section with Subtle Blue Gradient & Two-Column Layout */}
      <header className="hero-section-enhanced">
        <div className="container hero-container-grid">
          {/* Left Column: Text Content and Actions */}
          <div className="hero-left-content">
            <h1 className="hero-main-title">Find Your Dream Job</h1>
            <p className="hero-sub-text">
              Discover opportunities from top companies across India. Explore roles that fit your skills and goals.
            </p>
            
            {/* Search Input Box */}
            <form className="hero-search-inline-form" onSubmit={handleSearchSubmit}>
              <div className="search-bar-inner">
                <span className="search-pill-icon">🔍</span>
                <input
                  type="text"
                  placeholder="Job title, keywords, or company..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="search-input-field"
                  aria-label="Search jobs"
                />
                <button type="submit" className="btn btn-primary btn-search-enhanced">
                  Search
                </button>
              </div>
            </form>

            {/* Quick Actions / Navigation links */}
            <div className="hero-action-buttons">
              <Link to="/browse" className="btn btn-outline-white btn-lg">
                Browse Jobs
              </Link>
            </div>
          </div>

          {/* Right Column: Modern Career SVG Illustration */}
          <div className="hero-right-illustration">
            <svg 
              viewBox="0 0 500 400" 
              width="100%" 
              height="100%" 
              className="hero-svg-graphic"
              aria-hidden="true"
            >
              {/* Decorative Background Elements */}
              <defs>
                <linearGradient id="illustration-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0.03" />
                </linearGradient>
              </defs>
              <circle cx="250" cy="200" r="180" fill="url(#illustration-grad)" />
              <rect x="50" y="280" width="400" height="8" rx="4" fill="#ffffff" opacity="0.3" />
              
              {/* Large styled monitor screen */}
              <rect x="100" y="80" width="300" height="200" rx="8" fill="#1e293b" stroke="#ffffff" strokeWidth="6" />
              <rect x="110" y="90" width="280" height="150" rx="4" fill="#0f172a" />
              
              {/* Monitor stand */}
              <path d="M 230,280 L 270,280 L 260,320 L 240,320 Z" fill="#ffffff" opacity="0.9" />
              <rect x="210" y="320" width="80" height="10" rx="4" fill="#ffffff" />
              
              {/* Graphic code/charts on monitor */}
              <rect x="130" y="110" width="80" height="15" rx="3" fill="#0a66c2" />
              <rect x="130" y="135" width="120" height="8" rx="2" fill="#38bdf8" />
              <rect x="130" y="150" width="100" height="8" rx="2" fill="#cbd5e1" opacity="0.5" />
              
              {/* Circle charts on monitor */}
              <circle cx="320" cy="140" r="25" fill="none" stroke="#f59e0b" strokeWidth="6" />
              <circle cx="320" cy="140" r="25" fill="none" stroke="#10b981" strokeWidth="6" strokeDasharray="100 50" />
              
              {/* Floating job card illustration representing a listing */}
              <g transform="translate(260, 180)">
                <rect x="0" y="0" width="160" height="110" rx="10" fill="#ffffff" stroke="#e2e8f0" strokeWidth="3" filter="drop-shadow(0px 8px 16px rgba(0,0,0,0.15))" />
                {/* Logo icon inside card */}
                <rect x="15" y="15" width="32" height="32" rx="4" fill="#0a66c2" />
                <text x="31" y="37" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="bold">J</text>
                
                {/* Lines on card */}
                <rect x="58" y="18" width="85" height="10" rx="2" fill="#1e293b" />
                <rect x="58" y="34" width="55" height="6" rx="2" fill="#64748b" />
                
                {/* Details Pills inside card */}
                <rect x="15" y="65" width="60" height="12" rx="6" fill="#f0fdf4" />
                <text x="45" y="74" textAnchor="middle" fill="#15803d" fontSize="8" fontWeight="bold">₹ Remote</text>
                
                <rect x="82" y="65" width="63" height="12" rx="6" fill="#eff6ff" />
                <text x="113" y="74" textAnchor="middle" fill="#1d4ed8" fontSize="8" fontWeight="bold">Full-Time</text>
                
                {/* Small check star */}
                <circle cx="145" cy="10" r="8" fill="#10b981" />
                <text x="145" y="13" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="bold">✓</text>
              </g>
            </svg>
          </div>
        </div>
      </header>

      {/* Statistics Cards Area below Hero */}
      <section className="stats-row-section">
        <div className="container stats-container-grid">
          <div className="stat-highlight-card card text-center">
            <div className="stat-card-icon">💼</div>
            <h3>1000+</h3>
            <p>Active Jobs</p>
          </div>
          <div className="stat-highlight-card card text-center">
            <div className="stat-card-icon">🏢</div>
            <h3>250+</h3>
            <p>Top Companies</p>
          </div>
          <div className="stat-highlight-card card text-center">
            <div className="stat-card-icon">🌍</div>
            <h3>Remote</h3>
            <p>Opportunities</p>
          </div>
          <div className="stat-highlight-card card text-center">
            <div className="stat-card-icon">🤝</div>
            <h3>Trusted</h3>
            <p>Recruiters</p>
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header text-center">
            <h2>Featured Job Openings</h2>
            <p className="section-subtitle">Explore some of the most recently posted positions from outstanding companies.</p>
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="spinner"></div>
              <p>Fetching jobs...</p>
            </div>
          ) : error ? (
            <div className="alert alert-error text-center">{error}</div>
          ) : featuredJobs.length === 0 ? (
            /* Beautiful empty state if no jobs exist */
            <div className="empty-state-featured card text-center">
              <div className="empty-state-icon">📁</div>
              <h2>No Jobs Available</h2>
              <p className="empty-state-text">
                Check back later or ask recruiters to post opportunities. Alternatively, you can browse other positions.
              </p>
              <Link to="/browse" className="btn btn-primary btn-lg mt-15">
                Browse Jobs
              </Link>
            </div>
          ) : (
            <div className="jobs-grid">
              {featuredJobs.map((job) => (
                <JobCard key={job._id} job={job} />
              ))}
            </div>
          )}

          {featuredJobs.length > 0 && (
            <div className="text-center view-all-wrapper">
              <Link to="/browse" className="btn btn-outline btn-lg">
                Browse All Jobs
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
