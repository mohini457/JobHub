import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getRecruiterJobs, deleteJob } from '../services/jobService';

const RecruiterDashboard = () => {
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
        
        // Success alert/notification
        setActionMessage({ type: 'success', text: `Job "${title}" deleted successfully.` });
        
        // Remove from local list
        setJobs(jobs.filter((job) => job._id !== id));
        
        // Auto dismiss alert
        setTimeout(() => setActionMessage(null), 4000);
      } catch (err) {
        setActionMessage({ type: 'error', text: err.message || 'Failed to delete the job.' });
        setTimeout(() => setActionMessage(null), 4000);
      }
    }
  };

  return (
    <div className="recruiter-dashboard container page-padding">
      {/* Dashboard Top Header bar */}
      <div className="dashboard-header">
        <div>
          <h2>Recruiter Dashboard</h2>
          <p>Manage your job listings and view performance analytics.</p>
        </div>
        <Link to="/add-job" className="btn btn-primary">
          + Post a New Job
        </Link>
      </div>

      {/* Action Success/Error Alerts */}
      {actionMessage && (
        <div className={`alert alert-${actionMessage.type === 'success' ? 'success' : 'error'} mb-20`}>
          {actionMessage.text}
        </div>
      )}

      {/* Analytics widgets */}
      <div className="dashboard-stats-row">
        <div className="stat-card card">
          <h4>Total Postings</h4>
          <p className="stat-number">{jobs.length}</p>
        </div>
        <div className="stat-card card">
          <h4>Active Listings</h4>
          <p className="stat-number">{jobs.length}</p>
        </div>
        <div className="stat-card card">
          <h4>Avg. Applications</h4>
          <p className="stat-number">--</p>
        </div>
      </div>

      {/* Job list table/card representation */}
      <div className="dashboard-body card">
        <h3>Your Posted Jobs</h3>
        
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
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Company</th>
                  <th>Location</th>
                  <th>Salary</th>
                  <th>Type / Exp</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((job) => (
                  <tr key={job._id}>
                    <td>
                      <div className="table-job-title">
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
                      <span className="badge-inline">{job.jobType}</span>
                      <br />
                      <span className="badge-inline-secondary">{job.experience}</span>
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
    </div>
  );
};

export default RecruiterDashboard;
