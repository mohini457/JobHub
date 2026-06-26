import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { createJob } from '../services/jobService';

const AddJob = () => {
  const navigate = useNavigate();

  // Form states
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    salary: '',
    experience: 'Entry Level', // default select value
    jobType: 'Full-time',      // default select value
    skills: '',
    description: '',
  });

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const { title, company, location, salary, experience, jobType, skills, description } = formData;

  // Handle inputs change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Form submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Simple verification
    if (!title.trim() || !company.trim() || !location.trim() || !salary.trim() || !skills.trim() || !description.trim()) {
      setError('Please fill in all the required fields.');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Call API
      await createJob(formData);

      alert('Job posted successfully!');
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Failed to post job. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="job-form-page container page-padding">
      <div className="form-card-wrapper card">
        <div className="form-card-header">
          <Link to="/dashboard" className="btn-back-inline">&larr; Back to Dashboard</Link>
          <h2>Post a New Job Opportunity</h2>
          <p>Provide details about the role to reach qualified candidates.</p>
        </div>

        {error && <div className="alert alert-error mb-20">{error}</div>}

        <form onSubmit={handleSubmit} className="job-form">
          <div className="form-row">
            <div className="form-group col-md-6">
              <label htmlFor="title">Job Title <span className="required">*</span></label>
              <input
                id="title"
                type="text"
                name="title"
                className="form-control"
                placeholder="e.g. Senior Frontend Developer"
                value={title}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group col-md-6">
              <label htmlFor="company">Company Name <span className="required">*</span></label>
              <input
                id="company"
                type="text"
                name="company"
                className="form-control"
                placeholder="e.g. TechCorp Inc."
                value={company}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group col-md-6">
              <label htmlFor="location">Location <span className="required">*</span></label>
              <input
                id="location"
                type="text"
                name="location"
                className="form-control"
                placeholder="e.g. San Francisco, CA or Remote"
                value={location}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group col-md-6">
              <label htmlFor="salary">Salary Range <span className="required">*</span></label>
              <input
                id="salary"
                type="text"
                name="salary"
                className="form-control"
                placeholder="e.g. $90,000 - $120,000 / year"
                value={salary}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group col-md-6">
              <label htmlFor="jobType">Job Type <span className="required">*</span></label>
              <select
                id="jobType"
                name="jobType"
                className="form-control"
                value={jobType}
                onChange={handleChange}
                required
              >
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Remote">Remote</option>
              </select>
            </div>
            
            <div className="form-group col-md-6">
              <label htmlFor="experience">Experience Level <span className="required">*</span></label>
              <select
                id="experience"
                name="experience"
                className="form-control"
                value={experience}
                onChange={handleChange}
                required
              >
                <option value="Entry Level">Entry Level</option>
                <option value="Mid Level">Mid Level</option>
                <option value="Senior Level">Senior Level</option>
                <option value="Executive">Executive</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="skills">Required Skills <span className="required">*</span></label>
            <input
              id="skills"
              type="text"
              name="skills"
              className="form-control"
              placeholder="e.g. React, Node.js, Express, JavaScript (comma-separated)"
              value={skills}
              onChange={handleChange}
              required
            />
            <small className="form-help">Enter the required skills separated by commas.</small>
          </div>

          <div className="form-group">
            <label htmlFor="description">Job Description <span className="required">*</span></label>
            <textarea
              id="description"
              name="description"
              className="form-control text-area-large"
              placeholder="Provide a comprehensive job description, responsibilities, and benefits..."
              value={description}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <div className="form-actions-row">
            <Link to="/dashboard" className="btn btn-outline mr-10">
              Cancel
            </Link>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Posting Job...' : 'Post Job Listing'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddJob;
