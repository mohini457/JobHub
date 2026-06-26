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

  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [error, setError] = useState(null);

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
          setError('Access Denied: You are not authorized to edit this job posting.');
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
        setError(err.message || 'Failed to fetch job details');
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
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !company.trim() || !location.trim() || !salary.trim() || !skills.trim() || !description.trim()) {
      setError('Please fill in all the required fields.');
      return;
    }

    try {
      setSubmitLoading(true);
      setError(null);

      await updateJob(id, formData);
      alert('Job listing updated successfully!');
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Failed to update job listing.');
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
      <div className="form-card-wrapper card">
        <div className="form-card-header">
          <Link to="/dashboard" className="btn-back-inline">&larr; Back to Dashboard</Link>
          <h2>Edit Job Posting</h2>
          <p>Modify the details of your job opening below.</p>
        </div>

        {error && <div className="alert alert-error mb-20">{error}</div>}

        {/* Prevent form display if access is denied */}
        {(!error || !error.includes('Access Denied')) && (
          <form onSubmit={handleSubmit} className="job-form">
            <div className="form-row">
              <div className="form-group col-md-6">
                <label htmlFor="title">Job Title <span className="required">*</span></label>
                <input
                  id="title"
                  type="text"
                  name="title"
                  className="form-control"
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
                value={skills}
                onChange={handleChange}
                required
              />
              <small className="form-help">Separate individual skills with commas (e.g. React, CSS, Node.js)</small>
            </div>

            <div className="form-group">
              <label htmlFor="description">Job Description <span className="required">*</span></label>
              <textarea
                id="description"
                name="description"
                className="form-control text-area-large"
                value={description}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <div className="form-actions-row">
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
