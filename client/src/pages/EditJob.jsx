import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getJobById, updateJob } from '../services/jobService';
import { useAuth } from '../components/AuthContext';

const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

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
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [generalError, setGeneralError] = useState(null);

  const { title, company, location, salary, experience, jobType, skills, description } = formData;

  // Fetch existing job details to pre-populate form
  useEffect(() => {
    const fetchJobDetails = async () => {
      try {
        setLoading(true);
        const res = await getJobById(id);
        const jobData = res.data;

        // Check if the user is the owner (recruiter) of this job posting
        if (jobData.recruiterId !== user._id) {
          setGeneralError('Access Denied: You are not authorized to edit this job posting.');
          setLoading(false);
          return;
        }

        // Map skills array back to comma-separated string for form display
        const skillsString = jobData.skills ? jobData.skills.join(', ') : '';

        setFormData({
          title: jobData.title || '',
          company: jobData.company || '',
          location: jobData.location || '',
          salary: jobData.salary || '',
          experience: jobData.experience || 'Entry Level',
          jobType: jobData.jobType || 'Full-time',
          skills: skillsString,
          description: jobData.description || '',
        });
      } catch (err) {
        setGeneralError(err.message || 'Failed to fetch job details');
      } finally {
        setLoading(false);
      }
    };

    fetchJobDetails();
  }, [id, user._id]);

  // Handle inputs change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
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

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      setGeneralError('Please fix the validation errors below before submitting.');
      return;
    }

    try {
      setSubmitLoading(true);
      setGeneralError(null);

      await updateJob(id, formData);
      alert('Job listing updated successfully!');
      navigate('/dashboard');
    } catch (err) {
      setGeneralError(err.message || 'Failed to update job listing.');
    } finally {
      setSubmitLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container page-padding text-center">
        <div className="spinner"></div>
        <p>Loading job details for editing...</p>
      </div>
    );
  }

  return (
    <div className="job-form-page container page-padding">
      <div className="form-card-wrapper-enhanced card">
        <div className="form-card-header-enhanced">
          <Link to="/dashboard" className="btn-back-inline">&larr; Back to Dashboard</Link>
          <h2>Edit Job Posting</h2>
          <p>Modify the details of your job opening below.</p>
        </div>

        {generalError && <div className="alert alert-error mb-20">{generalError}</div>}

        {/* Prevent form display if access is denied */}
        {(!generalError || !generalError.includes('Access Denied')) && (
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
                value={skills}
                onChange={handleChange}
              />
              <small className="form-help">Separate individual skills with commas (e.g. React, CSS, Node.js)</small>
              {errors.skills && <span className="inline-validation-error">{errors.skills}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="description">
                📝 Job Description <span className="required">*</span>
              </label>
              <textarea
                id="description"
                name="description"
                className={`form-control text-area-large-enhanced ${errors.description ? 'is-invalid' : ''}`}
                value={description}
                onChange={handleChange}
              ></textarea>
              {errors.description && <span className="inline-validation-error">{errors.description}</span>}
            </div>

            <div className="form-actions-row-enhanced">
              <Link to="/dashboard" className="btn btn-outline mr-10">
                Cancel
              </Link>
              <button type="submit" className="btn btn-primary" disabled={submitLoading}>
                {submitLoading ? 'Updating Job...' : 'Update Job Listing'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default EditJob;
