import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import JobCard from '../components/JobCard';

const SavedJobs = () => {
  const [savedJobs, setSavedJobs] = useState([]);

  // Load saved jobs from local storage on mount
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('jobhub_saved_jobs') || '[]');
    setSavedJobs(saved);
  }, []);

  // Callback to update local state if a job is unsaved from the card
  const handleRemoveSaved = (jobId) => {
    const updated = savedJobs.filter((job) => job._id !== jobId);
    setSavedJobs(updated);
  };

  return (
    <div className="saved-jobs-page container page-padding">
      <div className="list-header">
        <h2>Your Saved Job Listings</h2>
        <p>Keep track of opportunities you are interested in.</p>
      </div>

      {savedJobs.length === 0 ? (
        <div className="empty-state card text-center p-40">
          <span className="empty-icon">⭐</span>
          <h3>No Saved Jobs</h3>
          <p>You haven't bookmarked any jobs yet. Browse available jobs and click the star icon to save them.</p>
          <Link to="/browse" className="btn btn-primary mt-15">
            Browse Opportunities
          </Link>
        </div>
      ) : (
        <div className="jobs-list-grid">
          {savedJobs.map((job) => (
            <JobCard key={job._id} job={job} onSaveToggle={handleRemoveSaved} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedJobs;
