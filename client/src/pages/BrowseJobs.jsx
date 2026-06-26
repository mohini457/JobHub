import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getJobs } from '../services/jobService';
import JobCard from '../components/JobCard';

const BrowseJobs = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter states
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [location, setLocation] = useState(searchParams.get('location') || '');
  const [jobType, setJobType] = useState(searchParams.get('jobType') || '');
  const [experience, setExperience] = useState(searchParams.get('experience') || '');

  // Fetch jobs whenever search parameters or filters change
  const fetchJobsList = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const filters = {
        search: searchParams.get('search') || '',
        location: searchParams.get('location') || '',
        jobType: searchParams.get('jobType') || '',
        experience: searchParams.get('experience') || '',
      };

      const res = await getJobs(filters);
      setJobs(res.data);
    } catch (err) {
      setError(err.message || 'Failed to load jobs list');
    } finally {
      setLoading(false);
    }
  };

  // Sync state with URL search params changes
  useEffect(() => {
    setSearch(searchParams.get('search') || '');
    setLocation(searchParams.get('location') || '');
    setJobType(searchParams.get('jobType') || '');
    setExperience(searchParams.get('experience') || '');
    
    fetchJobsList();
  }, [searchParams]);

  // Handle Search and Filter Form submission
  const handleApplyFilters = (e) => {
    e.preventDefault();
    const params = {};
    if (search.trim()) params.search = search.trim();
    if (location.trim()) params.location = location.trim();
    if (jobType) params.jobType = jobType;
    if (experience) params.experience = experience;
    
    setSearchParams(params);
  };

  // Reset all filters
  const handleClearFilters = () => {
    setSearch('');
    setLocation('');
    setJobType('');
    setExperience('');
    setSearchParams({});
  };

  return (
    <div className="browse-jobs-page container page-padding">
      <div className="browse-layout">
        
        {/* Sidebar Filters */}
        <aside className="filters-sidebar">
          <div className="filters-header">
            <h3>Filter Jobs</h3>
            <button className="btn-link" onClick={handleClearFilters}>
              Clear All
            </button>
          </div>
          
          <form onSubmit={handleApplyFilters} className="filters-form">
            <div className="form-group">
              <label htmlFor="search">Search Keywords</label>
              <input
                id="search"
                type="text"
                className="form-control"
                placeholder="Title or Company..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="location">Location</label>
              <input
                id="location"
                type="text"
                className="form-control"
                placeholder="City, State or Remote..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="jobType">Job Type</label>
              <select
                id="jobType"
                className="form-control"
                value={jobType}
                onChange={(e) => setJobType(e.target.value)}
              >
                <option value="">All Types</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Remote">Remote</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="experience">Experience Level</label>
              <select
                id="experience"
                className="form-control"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
              >
                <option value="">All Levels</option>
                <option value="Entry Level">Entry Level</option>
                <option value="Mid Level">Mid Level</option>
                <option value="Senior Level">Senior Level</option>
                <option value="Executive">Executive</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary btn-full-width">
              Apply Filters
            </button>
          </form>
        </aside>

        {/* Jobs List Area */}
        <main className="jobs-list-area">
          <div className="list-header">
            <h2>Available Job Positions</h2>
            <p>{jobs.length} job{jobs.length !== 1 ? 's' : ''} found</p>
          </div>

          {loading ? (
            <div className="loading-container card">
              <div className="spinner"></div>
              <p>Loading matching job opportunities...</p>
            </div>
          ) : error ? (
            <div className="alert alert-error">{error}</div>
          ) : jobs.length === 0 ? (
            <div className="empty-state card text-center">
              <span className="empty-icon">🔍</span>
              <h3>No Jobs Match Your Criteria</h3>
              <p>Try modifying your search keywords or adjusting your filters to see more results.</p>
              <button className="btn btn-primary" onClick={handleClearFilters}>
                View All Jobs
              </button>
            </div>
          ) : (
            <div className="jobs-list-grid">
              {jobs.map((job) => (
                <JobCard key={job._id} job={job} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default BrowseJobs;
