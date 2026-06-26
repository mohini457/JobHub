// Import required modules
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');

// Initialize the Express application
const app = express();

// Connect to Database
connectDB();


// Import Route Files
const authRoutes = require('./routes/authRoutes');
const jobRoutes = require('./routes/jobRoutes');

// Define Port
const PORT = process.env.PORT || 5000;

// Apply Middleware
app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use(express.json()); // Parse incoming JSON payloads

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);

// Base test route to verify server status
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to JobHub API Server' });
});

// Global error handler middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
