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
    e.preventDefault();
    if (!isAuthenticated || user.role !== 'candidate') {
      alert('Please log in as a candidate to save jobs.');
      return;
    }

    const saved = JSON.parse(localStorage.getItem('jobhub_saved_jobs') || '[]');
    let updated;

    if (isSaved) {
      updated = saved.filter((savedJob) => savedJob._id !== job._id);
      setIsSaved(false);
    } else {
      updated = [...saved, job];
      setIsSaved(true);
    }

    localStorage.setItem('jobhub_saved_jobs', JSON.stringify(updated));
    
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
    <div className="job-card-enhanced card">
      <div className="job-card-header">
        {/* Company Logo/Icon */}
        <div 
          className="company-logo-enhanced" 
          style={{ backgroundColor: getAvatarColor(job.company) }}
        >
          {job.company.charAt(0).toUpperCase()}
        </div>
        
        <div className="job-title-wrapper">
          <h3 className="job-title"><Link to={`/jobs/${job._id}`}>{job.title}</Link></h3>
          <p className="job-company">{job.company}</p>
        </div>
      </div>

      <div className="job-card-body">
        {/* Job Details Meta Badges */}
        <div className="job-meta-grid-enhanced">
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

        {/* Skills rounded badges */}
        <div className="job-skills-snippet-enhanced">
          {job.skills && job.skills.slice(0, 3).map((skill, index) => (
            <span key={index} className="skill-badge-pill">{skill}</span>
          ))}
          {job.skills && job.skills.length > 3 && (
            <span className="skill-badge-pill-more">+{job.skills.length - 3} more</span>
          )}
        </div>
      </div>

      {/* View Details and Save Job Action Buttons */}
      <div className="job-card-footer-enhanced">
        <Link to={`/jobs/${job._id}`} className="btn btn-primary btn-sm flex-1">
          View Details
        </Link>
        {(!isAuthenticated || user.role === 'candidate') && (
          <button 
            className={`btn btn-outline btn-sm ${isSaved ? 'btn-saved-active' : ''}`} 
            onClick={handleSave}
            title={isSaved ? 'Unsave Job' : 'Save Job'}
          >
            {isSaved ? '★ Saved' : '☆ Save'}
          </button>
        )}
      </div>
    </div>
  );
};

export default JobCard;
