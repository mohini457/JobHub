const express = require('express');
const router = express.Router();
const {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  getRecruiterJobs,
} = require('../controllers/jobController');
const { protect, recruiter } = require('../middleware/authMiddleware');

// Public Route: Get all jobs (with optional query filters)
router.get('/', getJobs);

// Private Route: Get jobs posted by the logged-in recruiter
// Note: This route is declared BEFORE the '/:id' route to avoid route parameter collision.
router.get('/recruiter/myjobs', protect, recruiter, getRecruiterJobs);

// Public Route: Get a specific job details
router.get('/:id', getJobById);

// Private Route: Post a new job (Recruiter only)
router.post('/', protect, recruiter, createJob);

// Private Route: Update a job posting (Recruiter only + Owner check in controller)
router.put('/:id', protect, recruiter, updateJob);

// Private Route: Delete a job posting (Recruiter only + Owner check in controller)
router.delete('/:id', protect, recruiter, deleteJob);

module.exports = router;
