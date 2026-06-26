const Job = require('../models/Job');

/**
 * @desc    Get all jobs (with optional search and filters)
 * @route   GET /api/jobs
 * @access  Public
 */
const getJobs = async (req, res) => {
  try {
    const { search, location, jobType, experience } = req.query;
    
    // Build the query object dynamically
    let queryObj = {};

    // Search by title or company (case-insensitive regex search)
    if (search) {
      queryObj.$or = [
        { title: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
      ];
    }

    // Filter by location (case-insensitive regex search)
    if (location) {
      queryObj.location = { $regex: location, $options: 'i' };
    }

    // Filter by job type (exact match, e.g., "Full-time")
    if (jobType) {
      queryObj.jobType = jobType;
    }

    // Filter by experience (exact match, e.g., "Entry Level")
    if (experience) {
      queryObj.experience = experience;
    }

    // Fetch jobs from database, sorted by latest
    const jobs = await Job.find(queryObj).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      data: jobs,
    });
  } catch (error) {
    console.error('Error fetching jobs:', error.message);
    res.status(500).json({ success: false, message: 'Server error fetching jobs' });
  }
};

/**
 * @desc    Get a single job details by ID
 * @route   GET /api/jobs/:id
 * @access  Public
 */
const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    res.status(200).json({
      success: true,
      data: job,
    });
  } catch (error) {
    console.error('Error fetching job details:', error.message);
    // If Mongoose ObjectId is invalid
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }
    res.status(500).json({ success: false, message: 'Server error fetching job details' });
  }
};

/**
 * @desc    Create a new job posting
 * @route   POST /api/jobs
 * @access  Private (Recruiter only)
 */
const createJob = async (req, res) => {
  try {
    const { title, company, location, salary, experience, jobType, skills, description } = req.body;

    // Validate inputs
    if (!title || !company || !location || !salary || !experience || !jobType || !skills || !description) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields' });
    }

    // Convert skills to array if it is a comma-separated string
    let skillsArray = skills;
    if (typeof skills === 'string') {
      skillsArray = skills.split(',').map((skill) => skill.trim());
    }

    // Create the job in the database
    const job = await Job.create({
      title,
      company,
      location,
      salary,
      experience,
      jobType,
      skills: skillsArray,
      description,
      recruiterId: req.user._id, // Set the recruiter from the auth middleware
    });

    res.status(201).json({
      success: true,
      message: 'Job posted successfully!',
      data: job,
    });
  } catch (error) {
    console.error('Error posting job:', error.message);
    res.status(500).json({ success: false, message: 'Server error creating job posting' });
  }
};

/**
 * @desc    Update a job posting
 * @route   PUT /api/jobs/:id
 * @access  Private (Recruiter only, Owner check)
 */
const updateJob = async (req, res) => {
  try {
    const { title, company, location, salary, experience, jobType, skills, description } = req.body;

    // Fetch the job
    let job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    // Check if the logged-in user is the owner (recruiter) of this job posting
    if (job.recruiterId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Access denied: You can only edit jobs posted by yourself',
      });
    }

    // Convert skills to array if it is a comma-separated string
    let skillsArray = skills;
    if (skills && typeof skills === 'string') {
      skillsArray = skills.split(',').map((skill) => skill.trim());
    }

    // Update job details
    job = await Job.findByIdAndUpdate(
      req.params.id,
      {
        title,
        company,
        location,
        salary,
        experience,
        jobType,
        skills: skillsArray || job.skills,
        description,
      },
      { new: true, runValidators: true } // Returns updated doc, runs validation
    );

    res.status(200).json({
      success: true,
      message: 'Job updated successfully!',
      data: job,
    });
  } catch (error) {
    console.error('Error updating job:', error.message);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }
    res.status(500).json({ success: false, message: 'Server error updating job posting' });
  }
};

/**
 * @desc    Delete a job posting
 * @route   DELETE /api/jobs/:id
 * @access  Private (Recruiter only, Owner check)
 */
const deleteJob = async (req, res) => {
  try {
    // Fetch the job
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    // Check if the logged-in user is the owner (recruiter) of this job posting
    if (job.recruiterId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Access denied: You can only delete jobs posted by yourself',
      });
    }

    // Remove the job from the database
    await Job.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Job deleted successfully!',
    });
  } catch (error) {
    console.error('Error deleting job:', error.message);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }
    res.status(500).json({ success: false, message: 'Server error deleting job' });
  }
};

/**
 * @desc    Get all jobs posted by the logged-in recruiter
 * @route   GET /api/jobs/recruiter/myjobs
 * @access  Private (Recruiter only)
 */
const getRecruiterJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ recruiterId: req.user._id }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      data: jobs,
    });
  } catch (error) {
    console.error('Error fetching recruiter jobs:', error.message);
    res.status(500).json({ success: false, message: 'Server error fetching recruiter jobs' });
  }
};

module.exports = {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  getRecruiterJobs,
};
