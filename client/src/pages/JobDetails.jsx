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
    <div className="job-details-page container page-padding">
      <Link to="/browse" className="btn-back">
        &larr; Back to Browse Jobs
      </Link>

      <div className="details-layout">
        
        {/* Main Details Section */}
        <main className="details-main card">
          <div className="details-header-wrapper">
            <div 
              className="details-company-logo" 
              style={{ backgroundColor: avatarColor(job.company) }}
            >
              {job.company.charAt(0).toUpperCase()}
            </div>
            <div className="details-title-box">
              <h2>{job.title}</h2>
              <p className="details-company-name">{job.company}</p>
              <p className="details-location">📍 {job.location}</p>
            </div>
          </div>

          <hr className="divider" />

          <section className="details-section">
            <h3>Job Description</h3>
            <div className="description-text">
              {job.description.split('\n').map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          <section className="details-section">
            <h3>Required Skills</h3>
            <div className="skills-container">
              {job.skills && job.skills.map((skill, index) => (
                <span key={index} className="skill-tag">{skill}</span>
              ))}
            </div>
          </section>
        </main>

        {/* Sidebar Info & Action Board */}
        <aside className="details-sidebar">
          <div className="sidebar-card card">
            <h3>Job Overview</h3>
            
            <ul className="overview-list">
              <li>
                <span className="overview-label">Job Type</span>
                <span className="overview-value">{job.jobType}</span>
              </li>
              <li>
                <span className="overview-label">Salary Range</span>
                <span className="overview-value">{job.salary}</span>
              </li>
              <li>
                <span className="overview-label">Experience</span>
                <span className="overview-value">{job.experience}</span>
              </li>
              <li>
                <span className="overview-label">Posted On</span>
                <span className="overview-value">
                  {new Date(job.createdAt).toLocaleDateString(undefined, {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </span>
              </li>
            </ul>

            {/* Actions for Candidate / Guest */}
            {(!isAuthenticated || user.role === 'candidate') && (
              <div className="sidebar-actions">
                <button
                  className={`btn btn-full-width ${isApplied ? 'btn-success' : 'btn-primary'}`}
                  onClick={handleApply}
                  disabled={isApplied}
                >
                  {isApplied ? '✓ Applied' : 'Apply Now'}
                </button>
                <button
                  className={`btn btn-outline btn-full-width ${isSaved ? 'btn-active-save' : ''}`}
                  onClick={handleSaveToggle}
                >
                  {isSaved ? '★ Saved' : '☆ Save Job'}
                </button>
              </div>
            )}

            {/* Warning note for Recruiters */}
            {isAuthenticated && user.role === 'recruiter' && (
              <div className="recruiter-note">
                <p>You are logged in as a Recruiter. Candidates will see "Apply Now" and "Save Job" options here.</p>
                {job.recruiterId === user._id && (
                  <Link to={`/edit-job/${job._id}`} className="btn btn-outline btn-full-width text-center">
                    Edit This Post
                  </Link>
                )}
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};

export default JobDetails;
