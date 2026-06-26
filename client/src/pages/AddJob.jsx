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
    experience: 'Entry Level',
    jobType: 'Full-time',
    skills: '',
    description: '',
  });

  // Validation errors state
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState(null);
  const [loading, setLoading] = useState(false);

  const { title, company, location, salary, experience, jobType, skills, description } = formData;

  // Handle inputs change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Clear field-specific validation error on keystroke
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: null,
      });
    }
  };

  // Form validator
  const validateForm = () => {
    const tempErrors = {};
    if (!title.trim()) tempErrors.title = 'Job title is required';
    if (!company.trim()) tempErrors.company = 'Company name is required';
    if (!location.trim()) tempErrors.location = 'Job location is required';
    if (!salary.trim()) tempErrors.salary = 'Salary range is required';
    if (!skills.trim()) tempErrors.skills = 'At least one required skill is required';
    if (!description.trim()) tempErrors.description = 'Job description is required';
    else if (description.trim().length < 50) tempErrors.description = 'Description should be at least 50 characters';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // Form submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      setGeneralError('Please fix the validation errors below before submitting.');
      return;
    }

    try {
      setLoading(true);
      setGeneralError(null);

      await createJob(formData);

      alert('Job posted successfully!');
      navigate('/dashboard');
    } catch (err) {
      setGeneralError(err.message || 'Failed to post job. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="job-form-page container page-padding">
      <div className="form-card-wrapper-enhanced card">
        <div className="form-card-header-enhanced">
          <Link to="/dashboard" className="btn-back-inline">&larr; Back to Dashboard</Link>
          <h2>Post a New Job Opportunity</h2>
          <p>Fill out the job parameters to reach qualified candidates.</p>
        </div>

        {generalError && <div className="alert alert-error mb-20">{generalError}</div>}

        <form onSubmit={handleSubmit} className="job-form-enhanced">
          
          <div className="form-row-enhanced">
            <div className="form-group col-md-6">
              <label htmlFor="title">
                💼 Job Title <span className="required">*</span>
              </label>
              <input
                id="title"
                type="text"
                name="title"
                className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                placeholder="e.g. Senior React Developer"
                value={title}
                onChange={handleChange}
              />
              {errors.title && <span className="inline-validation-error">{errors.title}</span>}
            </div>
            
            <div className="form-group col-md-6">
              <label htmlFor="company">
                🏢 Company Name <span className="required">*</span>
              </label>
              <input
                id="company"
                type="text"
                name="company"
                className={`form-control ${errors.company ? 'is-invalid' : ''}`}
                placeholder="e.g. Google India"
                value={company}
                onChange={handleChange}
              />
              {errors.company && <span className="inline-validation-error">{errors.company}</span>}
            </div>
          </div>

          <div className="form-row-enhanced">
            <div className="form-group col-md-6">
              <label htmlFor="location">
                📍 Location <span className="required">*</span>
              </label>
              <input
                id="location"
                type="text"
                name="location"
                className={`form-control ${errors.location ? 'is-invalid' : ''}`}
                placeholder="e.g. Bangalore, KA or Remote"
                value={location}
                onChange={handleChange}
              />
              {errors.location && <span className="inline-validation-error">{errors.location}</span>}
            </div>
            
            <div className="form-group col-md-6">
              <label htmlFor="salary">
                💵 Salary Range <span className="required">*</span>
              </label>
              <input
                id="salary"
                type="text"
                name="salary"
                className={`form-control ${errors.salary ? 'is-invalid' : ''}`}
                placeholder="e.g. ₹12,00,000 - ₹18,00,000 / year"
                value={salary}
                onChange={handleChange}
              />
              {errors.salary && <span className="inline-validation-error">{errors.salary}</span>}
            </div>
          </div>

          <div className="form-row-enhanced">
            <div className="form-group col-md-6">
              <label htmlFor="jobType">
                ⏱ Job Type <span className="required">*</span>
              </label>
              <select
                id="jobType"
                name="jobType"
                className="form-control select-enhanced"
                value={jobType}
                onChange={handleChange}
              >
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Remote">Remote</option>
              </select>
            </div>
            
            <div className="form-group col-md-6">
              <label htmlFor="experience">
                🎓 Experience Level <span className="required">*</span>
              </label>
              <select
                id="experience"
                name="experience"
                className="form-control select-enhanced"
                value={experience}
                onChange={handleChange}
              >
                <option value="Entry Level">Entry Level</option>
                <option value="Mid Level">Mid Level</option>
                <option value="Senior Level">Senior Level</option>
                <option value="Executive">Executive</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="skills">
              ⚡ Required Skills <span className="required">*</span>
            </label>
            <input
              id="skills"
              type="text"
              name="skills"
              className={`form-control ${errors.skills ? 'is-invalid' : ''}`}
              placeholder="e.g. React, Node.js, JavaScript, CSS (comma-separated)"
              value={skills}
              onChange={handleChange}
            />
            <small className="form-help">Provide core required technologies separated by commas.</small>
            {errors.skills && <span className="inline-validation-error">{errors.skills}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="description">
              📝 Detailed Job Description <span className="required">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              className={`form-control text-area-large-enhanced ${errors.description ? 'is-invalid' : ''}`}
              placeholder="Provide a comprehensive job description, day-to-day responsibilities, expectations, and benefit packages (minimum 50 characters)..."
              value={description}
              onChange={handleChange}
            ></textarea>
            {errors.description && <span className="inline-validation-error">{errors.description}</span>}
          </div>

          <div className="form-actions-row-enhanced">
            <Link to="/dashboard" className="btn btn-outline mr-10">
              Cancel
            </Link>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Publishing...' : 'Publish Job'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddJob;
