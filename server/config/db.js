// Import Mongoose to connect to MongoDB
const mongoose = require('mongoose');

// Asynchronous function to connect to MongoDB
const connectDB = async () => {
  try {
    // Attempt to connect using the URI from environment variables
    const conn = await mongoose.connect(process.env.MONGO_URI);
    
    console.log(`MongoDB Connected Successfully: ${conn.connection.host}`);
  } catch (error) {
    // Print the connection error and exit the application
    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1); // Exit process with failure code
  }
};

// Export the connection function
module.exports = connectDB;
