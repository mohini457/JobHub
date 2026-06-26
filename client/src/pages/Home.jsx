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
      {/* Hero Section */}
      <header className="hero-section">
        <div className="hero-content text-center">
          <h1 className="hero-title">Find Your Dream Job Today</h1>
          <p className="hero-subtitle">
            Discover thousands of job opportunities or post positions to hire top talent on the web's most trusted portal.
          </p>
          
          {/* Hero Search Box */}
          <form className="hero-search-form" onSubmit={handleSearchSubmit}>
            <div className="search-input-group">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Job title, keywords, or company..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="search-field"
              />
              <button type="submit" className="btn btn-primary btn-search">
                Search Jobs
              </button>
            </div>
          </form>
        </div>
      </header>

      {/* Featured Jobs Section */}
      <section className="featured-section">
        <div className="section-container">
          <div className="section-header">
            <h2>Featured Job Openings</h2>
            <p>Explore some of the most recently posted positions from outstanding companies.</p>
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="spinner"></div>
              <p>Fetching jobs...</p>
            </div>
          ) : error ? (
            <div className="alert alert-error text-center">{error}</div>
          ) : featuredJobs.length === 0 ? (
            <div className="empty-state text-center">
              <p className="empty-icon">📁</p>
              <h3>No jobs posted yet</h3>
              <p>Be the first to post a job or check back later!</p>
            </div>
          ) : (
            <div className="jobs-grid">
              {featuredJobs.map((job) => (
                <JobCard key={job._id} job={job} />
              ))}
            </div>
          )}

          <div className="text-center view-all-wrapper">
            <Link to="/browse" className="btn btn-outline btn-lg">
              Browse All Jobs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
