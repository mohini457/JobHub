import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getJobById } from '../services/jobService';
import { useAuth } from '../components/AuthContext';

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [isSaved, setIsSaved] = useState(false);
  const [isApplied, setIsApplied] = useState(false);

  // Fetch job details and check local storage for save/apply states
  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);
        const res = await getJobById(id);
        setJob(res.data);

        // Check local storage for bookmark status
        const saved = JSON.parse(localStorage.getItem('jobhub_saved_jobs') || '[]');
        setIsSaved(saved.some((item) => item._id === id));

        // Check local storage for application status
        const applied = JSON.parse(localStorage.getItem('jobhub_applied_jobs') || '[]');
        setIsApplied(applied.includes(id));
      } catch (err) {
        setError(err.message || 'Job not found');
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  // Handle job saving/unsaving
  const handleSaveToggle = () => {
    if (!isAuthenticated || user.role !== 'candidate') {
      alert('Please log in as a candidate to save jobs.');
      return;
    }

    const saved = JSON.parse(localStorage.getItem('jobhub_saved_jobs') || '[]');
    let updated;

    if (isSaved) {
      updated = saved.filter((item) => item._id !== id);
      setIsSaved(false);
    } else {
      updated = [...saved, job];
      setIsSaved(true);
    }

    localStorage.setItem('jobhub_saved_jobs', JSON.stringify(updated));
  };

  // Handle job application
  const handleApply = () => {
    if (!isAuthenticated || user.role !== 'candidate') {
      alert('Please log in as a candidate to apply for jobs.');
      return;
    }

    const applied = JSON.parse(localStorage.getItem('jobhub_applied_jobs') || '[]');
    if (!applied.includes(id)) {
      applied.push(id);
      localStorage.setItem('jobhub_applied_jobs', JSON.stringify(applied));
    }
    
    setIsApplied(true);
    alert(`Successfully applied for the position of ${job.title} at ${job.company}!`);
  };

  if (loading) {
    return (
      <div className="container page-padding text-center">
        <div className="spinner"></div>
        <p>Loading job details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container page-padding">
        <div className="alert alert-error text-center">
          <h3>Error</h3>
          <p>{error}</p>
          <Link to="/browse" className="btn btn-primary mt-15">
            Back to Browse Jobs
          </Link>
        </div>
      </div>
    );
  }

  // Generate color code for avatar logo
  const avatarColor = (name) => {
    const colors = ['#0a66c2', '#0073b1', '#00a0dc', '#8f58ba', '#1a9a6c', '#e05638', '#f59e0b'];
    return colors[(name.charCodeAt(0) || 0) % colors.length];
  };

  return (
    <div className="job-details-page-enhanced container page-padding">
      <Link to="/browse" className="btn-back-link">
        &larr; Back to Browse Jobs
      </Link>

      {/* Unified Modern Card Wrapping Everything */}
      <div className="details-unified-card card">
        
        {/* Header Block */}
        <div className="details-header-block">
          <div 
            className="details-company-logo-enhanced" 
            style={{ backgroundColor: avatarColor(job.company) }}
          >
            {job.company.charAt(0).toUpperCase()}
          </div>
          <div className="details-title-box-enhanced">
            <h2>{job.title}</h2>
            <div className="details-sub-header">
              <span className="details-company">{job.company}</span>
              <span className="details-dot">•</span>
              <span className="details-location">📍 {job.location}</span>
            </div>
          </div>
        </div>

        <hr className="divider" />

        {/* Overview Grid Section */}
        <div className="details-meta-highlights-grid">
          <div className="highlight-item">
            <span className="highlight-label">Salary Range</span>
            <span className="highlight-value">💵 {job.salary}</span>
          </div>
          <div className="highlight-item">
            <span className="highlight-label">Experience Level</span>
            <span className="highlight-value">⏱ {job.experience}</span>
          </div>
          <div className="highlight-item">
            <span className="highlight-label">Job Type</span>
            <span className="highlight-value">💼 {job.jobType}</span>
          </div>
          <div className="highlight-item">
            <span className="highlight-label">Date Posted</span>
            <span className="highlight-value">
              📅 {new Date(job.createdAt).toLocaleDateString(undefined, {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
          </div>
        </div>

        <hr className="divider" />

        {/* Required Skills Section */}
        <section className="details-body-section">
          <h3>Required Skills</h3>
          <div className="details-skills-container">
            {job.skills && job.skills.map((skill, index) => (
              <span key={index} className="details-skill-badge">{skill}</span>
            ))}
          </div>
        </section>

        {/* Full Job Description Section */}
        <section className="details-body-section">
          <h3>Job Description</h3>
          <div className="details-description-text">
            {job.description.split('\n').map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </section>

        <hr className="divider" />

        {/* Actions Row at the bottom of the card */}
        <div className="details-actions-row">
          <button 
            className="btn btn-outline" 
            onClick={() => navigate(-1)}
          >
            &larr; Back
          </button>
          
          <div className="actions-right-side">
            {/* Actions for Candidate / Guest */}
            {(!isAuthenticated || user.role === 'candidate') && (
              <>
                <button
                  className={`btn btn-outline ${isSaved ? 'btn-saved-active' : ''}`}
                  onClick={handleSaveToggle}
                >
                  {isSaved ? '★ Saved' : '☆ Save Job'}
                </button>
                <button
                  className={`btn ${isApplied ? 'btn-success' : 'btn-primary'}`}
                  onClick={handleApply}
                  disabled={isApplied}
                >
                  {isApplied ? '✓ Applied' : 'Apply Now'}
                </button>
              </>
            )}

            {/* Note/Actions for Recruiter */}
            {isAuthenticated && user.role === 'recruiter' && (
              <div className="recruiter-details-actions">
                {job.recruiterId === user._id ? (
                  <Link to={`/edit-job/${job._id}`} className="btn btn-primary">
                    ✏️ Edit This Job Post
                  </Link>
                ) : (
                  <span className="recruiter-view-note">Viewing as Recruiter</span>
                )}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default JobDetails;
