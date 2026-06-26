import api from './api';

/**
 * Fetch all jobs with optional filters (search, location, jobType, experience)
 */
export const getJobs = async (filters = {}) => {
  // Cleans empty/undefined keys from parameters
  const params = {};
  Object.keys(filters).forEach((key) => {
    if (filters[key] !== undefined && filters[key] !== '') {
      params[key] = filters[key];
    }
  });

  const response = await api.get('/jobs', { params });
  return response.data; // Returns { success, count, data: [...] }
};

/**
 * Fetch a single job details by ID
 */
export const getJobById = async (id) => {
  const response = await api.get(`/jobs/${id}`);
  return response.data; // Returns { success, data: {...} }
};

/**
 * Post a new job (Recruiter only)
 */
export const createJob = async (jobData) => {
  const response = await api.post('/jobs', jobData);
  return response.data; // Returns { success, message, data: {...} }
};

/**
 * Update an existing job (Recruiter only, owner validation on backend)
 */
export const updateJob = async (id, jobData) => {
  const response = await api.put(`/jobs/${id}`, jobData);
  return response.data; // Returns { success, message, data: {...} }
};

/**
 * Delete a job posting (Recruiter only, owner validation on backend)
 */
export const deleteJob = async (id) => {
  const response = await api.delete(`/jobs/${id}`);
  return response.data; // Returns { success, message }
};

/**
 * Fetch all jobs posted by the logged-in recruiter
 */
export const getRecruiterJobs = async () => {
  const response = await api.get('/jobs/recruiter/myjobs');
  return response.data; // Returns { success, count, data: [...] }
};
