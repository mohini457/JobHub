import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getRecruiterJobs, deleteJob } from '../services/jobService';
import { useAuth } from '../components/AuthContext';

const RecruiterDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionMessage, setActionMessage] = useState(null);

  // Fetch recruiter's jobs
  const fetchMyJobs = async () => {
    try {
      setLoading(true);
      const res = await getRecruiterJobs();
      setJobs(res.data);
    } catch (err) {
      setError(err.message || 'Failed to load your posted jobs.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyJobs();
  }, []);

  // Handle delete operation
  const handleDelete = async (id, title) => {
    if (window.confirm(`Are you sure you want to delete the job posting for "${title}"?`)) {
      try {
        setError(null);
        await deleteJob(id);
        
        setActionMessage({ type: 'success', text: `Job "${title}" deleted successfully.` });
        setJobs(jobs.filter((job) => job._id !== id));
        
        setTimeout(() => setActionMessage(null), 4000);
      } catch (err) {
        setActionMessage({ type: 'error', text: err.message || 'Failed to delete the job.' });
        setTimeout(() => setActionMessage(null), 4000);
      }
    }
  };

  // Get latest job link for Quick Action
  const latestJobId = jobs.length > 0 ? jobs[0]._id : null;

  return (
    <div className="recruiter-dashboard container page-padding">
      
      {/* 1. Dashboard Header with welcome details */}
      <div className="dashboard-header-enhanced">
        <div className="welcome-box">
          <span className="wave-icon">👋</span>
          <div>
            <h2>Welcome, {user ? user.name : 'Recruiter'}</h2>
            <p>Here is an overview of your recruitment campaigns and opportunities.</p>
          </div>
        </div>
        <Link to="/add-job" className="btn btn-primary btn-post-header">
          + Post New Job
        </Link>
      </div>

      {/* Action Alerts */}
      {actionMessage && (
        <div className={`alert alert-${actionMessage.type === 'success' ? 'success' : 'error'} mb-20`}>
          {actionMessage.text}
        </div>
      )}

      {/* 2. Summary Cards Grid */}
      <div className="dashboard-stats-row-enhanced">
        <div className="stat-highlight-card card">
          <div className="stat-card-header">
            <h4>Total Jobs Posted</h4>
            <span className="stat-icon-badge">📁</span>
          </div>
          <p className="stat-number">{jobs.length}</p>
          <span className="stat-trend-text positive">Active listings</span>
        </div>
        
        <div className="stat-highlight-card card">
          <div className="stat-card-header">
            <h4>Active Listings</h4>
            <span className="stat-icon-badge active-green">🟢</span>
          </div>
          <p className="stat-number">{jobs.length}</p>
          <span className="stat-trend-text positive">Open for applications</span>
        </div>

        <div className="stat-highlight-card card">
          <div className="stat-card-header">
            <h4>Draft Jobs</h4>
            <span className="stat-icon-badge">📝</span>
          </div>
          <p className="stat-number">0</p>
          <span className="stat-trend-text neutral">No drafts saved</span>
        </div>

        <div className="stat-highlight-card card">
          <div className="stat-card-header">
            <h4>Applications Received</h4>
            <span className="stat-icon-badge">📩</span>
          </div>
          <p className="stat-number">--</p>
          <span className="stat-trend-text">System tracking active</span>
        </div>
      </div>

      {/* 3. Quick Actions Panel */}
      <section className="quick-actions-panel card mb-20">
        <h3>Quick Actions</h3>
        <div className="quick-actions-grid">
          <Link to="/add-job" className="btn btn-outline quick-action-btn">
            ➕ Post New Job
          </Link>
          <Link to="/browse" className="btn btn-outline quick-action-btn">
            🔍 View All Jobs
          </Link>
          {latestJobId ? (
            <Link to={`/edit-job/${latestJobId}`} className="btn btn-outline quick-action-btn">
              ✏️ Edit Latest Job
            </Link>
          ) : (
            <button className="btn btn-outline quick-action-btn" disabled>
              ✏️ Edit Latest Job (No posts)
            </button>
          )}
        </div>
      </section>

      {/* 4. Recent Jobs Listings */}
      <div className="dashboard-body card">
        <div className="dashboard-body-header">
          <h3>Recent Job Listings</h3>
          <span className="table-count-label">{jobs.length} listed</span>
        </div>
        
        {loading ? (
          <div className="loading-container p-40">
            <div className="spinner"></div>
            <p>Loading your job listings...</p>
          </div>
        ) : error ? (
          <div className="alert alert-error">{error}</div>
        ) : jobs.length === 0 ? (
          <div className="empty-state text-center p-40">
            <span className="empty-icon">📝</span>
            <h3>No Jobs Posted Yet</h3>
            <p>You haven't posted any job opportunities. Get started by clicking the button below.</p>
            <Link to="/add-job" className="btn btn-primary mt-15">
              Post Your First Job
            </Link>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="dashboard-table-enhanced">
              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Company</th>
                  <th>Location</th>
                  <th>Salary</th>
                  <th>Type & Experience</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((job) => (
                  <tr key={job._id}>
                    <td>
                      <div className="table-job-title-enhanced">
                        <Link to={`/jobs/${job._id}`}>{job.title}</Link>
                      </div>
                      <span className="table-date">
                        Posted: {new Date(job.createdAt).toLocaleDateString()}
                      </span>
                    </td>
                    <td>{job.company}</td>
                    <td>{job.location}</td>
                    <td>{job.salary}</td>
                    <td>
                      <div className="table-badges">
                        <span className="badge-inline">{job.jobType}</span>
                        <span className="badge-inline-secondary">{job.experience}</span>
                      </div>
                    </td>
                    <td className="text-right table-actions">
                      <Link to={`/edit-job/${job._id}`} className="btn btn-outline btn-sm mr-5">
                        Edit
                      </Link>
                      <button 
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(job._id, job.title)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 5. Floating Action Button (FAB) in bottom-right corner */}
      <button 
        className="floating-action-button" 
        onClick={() => navigate('/add-job')}
        title="Post a New Job"
        aria-label="Post a new job"
      >
        <span className="fab-icon">+</span>
        <span className="fab-text">Post Job</span>
      </button>
    </div>
  );
};

export default RecruiterDashboard;
