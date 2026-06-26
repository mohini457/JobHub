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
        <aside className="filters-sidebar-enhanced card">
          <div className="filters-header-enhanced">
            <h3>Refine Search</h3>
            <button className="btn-clear-filters" onClick={handleClearFilters}>
              Reset All
            </button>
          </div>
          
          <form onSubmit={handleApplyFilters} className="filters-form-enhanced">
            
            <div className="form-group-icon">
              <label htmlFor="search">Keywords</label>
              <div className="input-icon-wrapper">
                <span className="input-inside-icon">🔍</span>
                <input
                  id="search"
                  type="text"
                  className="form-control form-control-icon"
                  placeholder="Job title or keywords..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group-icon">
              <label htmlFor="location">Location</label>
              <div className="input-icon-wrapper">
                <span className="input-inside-icon">📍</span>
                <input
                  id="location"
                  type="text"
                  className="form-control form-control-icon"
                  placeholder="e.g. Bangalore, Remote..."
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="jobType">Job Type</label>
              <select
                id="jobType"
                className="form-control"
                value={jobType}
                onChange={(e) => setJobType(e.target.value)}
              >
                <option value="">All Employment Types</option>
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
                <option value="">All Experience Levels</option>
                <option value="Entry Level">Entry Level</option>
                <option value="Mid Level">Mid Level</option>
                <option value="Senior Level">Senior Level</option>
                <option value="Executive">Executive</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary btn-full-width btn-apply-filters mt-15">
              Search Opportunities
            </button>
          </form>
        </aside>

        {/* Jobs List Area */}
        <main className="jobs-list-area-enhanced">
          <div className="list-header-enhanced">
            <div>
              <h2>Search Results</h2>
              <p className="sub-title">{jobs.length} relevant position{jobs.length !== 1 ? 's' : ''} matching your profile.</p>
            </div>
          </div>

          {loading ? (
            <div className="loading-container-enhanced card">
              <div className="spinner"></div>
              <p>Searching through databases...</p>
            </div>
          ) : error ? (
            <div className="alert alert-error">{error}</div>
          ) : jobs.length === 0 ? (
            /* Beautiful Empty State for No Search Results */
            <div className="empty-state-search card text-center">
              <div className="empty-state-search-icon">🔍</div>
              <h2>No Matching Results</h2>
              <p className="empty-state-search-text">
                We couldn't find any job postings matching your current filter selection. Try adjusting your keywords, locations, or clear all filters to see more listings.
              </p>
              <button className="btn btn-primary mt-15" onClick={handleClearFilters}>
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="jobs-list-grid-enhanced">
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
