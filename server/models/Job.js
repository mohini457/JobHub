// Import mongoose
const mongoose = require('mongoose');

// Define the Job Schema
const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add a job title'],
      trim: true,
    },
    company: {
      type: String,
      required: [true, 'Please add a company name'],
      trim: true,
    },
    location: {
      type: String,
      required: [true, 'Please add a location'],
      trim: true,
    },
    salary: {
      type: String,
      required: [true, 'Please add a salary range or package'],
      trim: true,
    },
    experience: {
      type: String,
      required: [true, 'Please specify required experience (e.g., 2+ years, Entry Level)'],
      trim: true,
    },
    jobType: {
      type: String,
      required: [true, 'Please specify the job type (e.g., Full-time, Part-time, Contract, Remote)'],
      trim: true,
    },
    skills: {
      type: [String], // Array of skills required
      required: [true, 'Please add at least one required skill'],
    },
    description: {
      type: String,
      required: [true, 'Please add a job description'],
      trim: true,
    },
    recruiterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // Reference to the User model
      required: [true, 'A job must be associated with a recruiter'],
    },
  },
  {
    timestamps: true, // Automatically manages createdAt and updatedAt fields
  }
);

// Create and export the Job model
const Job = mongoose.model('Job', jobSchema);
module.exports = Job;
