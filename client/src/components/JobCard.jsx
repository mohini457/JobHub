import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from './AuthContext';

const JobCard = ({ job, onSaveToggle }) => {
  const { user, isAuthenticated } = useAuth();
  const [isSaved, setIsSaved] = useState(false);

  // Check if this job is currently saved in local storage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('jobhub_saved_jobs') || '[]');
    const exists = saved.some((savedJob) => savedJob._id === job._id);
    setIsSaved(exists);
  }, [job._id]);

  // Handle saving/unsaving the job
  const handleSave = (e) => {
    e.preventDefault(); // Prevent navigating if wrapped in a link
    if (!isAuthenticated || user.role !== 'candidate') {
      alert('Please login as a candidate to save jobs.');
      return;
    }

    const saved = JSON.parse(localStorage.getItem('jobhub_saved_jobs') || '[]');
    let updated;

    if (isSaved) {
      // Remove from saved list
      updated = saved.filter((savedJob) => savedJob._id !== job._id);
      setIsSaved(false);
    } else {
      // Add to saved list
      updated = [...saved, job];
      setIsSaved(true);
    }

    localStorage.setItem('jobhub_saved_jobs', JSON.stringify(updated));
    
    // Optional callback to refresh parent list if we are on the Saved Jobs page
    if (onSaveToggle) {
      onSaveToggle(job._id);
    }
  };

  // Generate a background color for the company avatar based on its name
  const getAvatarColor = (name) => {
    const colors = ['#0a66c2', '#0073b1', '#00a0dc', '#8f58ba', '#1a9a6c', '#e05638', '#f59e0b'];
    const charCode = name.charCodeAt(0) || 0;
    return colors[charCode % colors.length];
  };

  return (
    <div className="job-card">
      <div className="job-card-header">
        {/* Company Logo Placeholder */}
        <div 
          className="company-logo" 
          style={{ backgroundColor: getAvatarColor(job.company) }}
        >
          {job.company.charAt(0).toUpperCase()}
        </div>
        
        <div className="job-title-wrapper">
          <h3 className="job-title">{job.title}</h3>
          <p className="job-company">{job.company}</p>
        </div>

        {/* Saved/Bookmark Button (Shown only to Candidates or Guests) */}
        {(!isAuthenticated || user.role === 'candidate') && (
          <button 
            className={`save-btn ${isSaved ? 'saved' : ''}`} 
            onClick={handleSave}
            title={isSaved ? 'Unsave Job' : 'Save Job'}
            aria-label={isSaved ? 'Unsave Job' : 'Save Job'}
          >
            <span className="bookmark-icon">★</span>
          </button>
        )}
      </div>

      <div className="job-card-body">
        {/* Job Details Badges */}
        <div className="job-meta-grid">
          <div className="meta-item">
            <span className="meta-icon">📍</span> {job.location}
          </div>
          <div className="meta-item">
            <span className="meta-icon">💼</span> {job.jobType}
          </div>
          <div className="meta-item">
            <span className="meta-icon">⏱</span> {job.experience}
          </div>
          <div className="meta-item">
            <span className="meta-icon">💵</span> {job.salary}
          </div>
        </div>

        {/* Skills Snippet */}
        <div className="job-skills-snippet">
          {job.skills && job.skills.slice(0, 3).map((skill, index) => (
            <span key={index} className="skill-badge">{skill}</span>
          ))}
          {job.skills && job.skills.length > 3 && (
            <span className="skill-badge-more">+{job.skills.length - 3} more</span>
          )}
        </div>
      </div>

      <div className="job-card-footer">
        <Link to={`/jobs/${job._id}`} className="btn btn-outline btn-full-width text-center">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default JobCard;
