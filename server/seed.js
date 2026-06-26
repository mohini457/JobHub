const mongoose = require('mongoose');
const User = require('./models/User');
const Job = require('./models/Job');
require('dotenv').config();

const seedDB = async () => {
  try {
    // Connect to MongoDB
    console.log('Connecting to database for seeding...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB.');

    // Clear existing data
    console.log('Clearing existing database collections...');
    await User.deleteMany({});
    await Job.deleteMany({});
    console.log('Database cleared.');

    // Seed Recruiters and Candidates
    console.log('Creating seed users (Candidate and Recruiter)...');
    // Mongoose pre-save middleware in User.js automatically hashes the plain-text passwords
    const users = await User.create([
      {
        name: 'Aarav Sharma',
        email: 'recruiter1@jobhub.com',
        password: 'password123',
        role: 'recruiter',
      },
      {
        name: 'Priya Patel',
        email: 'recruiter2@jobhub.com',
        password: 'password123',
        role: 'recruiter',
      },
      {
        name: 'Amit Verma',
        email: 'candidate1@jobhub.com',
        password: 'password123',
        role: 'candidate',
      },
      {
        name: 'Neha Gupta',
        email: 'candidate2@jobhub.com',
        password: 'password123',
        role: 'candidate',
      },
    ]);
    
    console.log(`Created ${users.length} user accounts.`);

    const recruiter1Id = users[0]._id;
    const recruiter2Id = users[1]._id;

    // Seed 10 realistic jobs
    console.log('Creating seed job listings...');
    const jobs = await Job.create([
      {
        title: 'Frontend Developer',
        company: 'Google',
        location: 'Bangalore',
        salary: '₹18,00,000 - ₹24,00,000 / year',
        experience: 'Mid Level',
        jobType: 'Full-time',
        skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Redux'],
        description: 'Google is looking for a Frontend Developer to build beautiful, fast interfaces for our search and cloud portals. You will work alongside world-class designers and engineers to implement pixel-perfect user flows.',
        recruiterId: recruiter1Id,
      },
      {
        title: 'Backend Developer',
        company: 'Microsoft',
        location: 'Hyderabad',
        salary: '₹20,00,000 - ₹28,00,000 / year',
        experience: 'Senior Level',
        jobType: 'Full-time',
        skills: ['Node.js', 'Express', 'MongoDB', 'REST APIs', 'TypeScript'],
        description: 'Join the Microsoft Cloud team to design scalable APIs and manage cloud database operations. Responsible for data integration, security compliance, and microservices architecture.',
        recruiterId: recruiter1Id,
      },
      {
        title: 'Java Developer',
        company: 'Amazon',
        location: 'Chennai',
        salary: '₹15,00,000 - ₹22,00,000 / year',
        experience: 'Mid Level',
        jobType: 'Full-time',
        skills: ['Java', 'Spring Boot', 'Microservices', 'SQL', 'AWS'],
        description: 'Develop robust enterprise microservices for our core e-commerce fulfillment engine. Optimize high-volume database queries and manage event-driven services.',
        recruiterId: recruiter1Id,
      },
      {
        title: 'MERN Stack Developer',
        company: 'Adobe',
        location: 'Noida',
        salary: '₹14,00,000 - ₹20,00,000 / year',
        experience: 'Mid Level',
        jobType: 'Full-time',
        skills: ['MongoDB', 'Express', 'React', 'Node.js', 'JavaScript'],
        description: 'Work on Adobe Creative Cloud web services using modern JavaScript stacks. Build clean dashboards and integrate multimedia collaboration APIs.',
        recruiterId: recruiter1Id,
      },
      {
        title: 'React Developer',
        company: 'Flipkart',
        location: 'Bangalore',
        salary: '₹12,00,000 - ₹18,00,000 / year',
        experience: 'Entry Level',
        jobType: 'Full-time',
        skills: ['React', 'JavaScript', 'Webpack', 'CSS3', 'Git'],
        description: 'Join Flipkart\'s web customer experience team to optimize cart flows and product lists. Implement lazy loading, split testing, and responsive CSS layouts.',
        recruiterId: recruiter1Id,
      },
      {
        title: 'Node.js Developer',
        company: 'Infosys',
        location: 'Pune',
        salary: '₹6,00,000 - ₹9,00,000 / year',
        experience: 'Entry Level',
        jobType: 'Full-time',
        skills: ['Node.js', 'Express', 'JavaScript', 'SQL', 'MongoDB'],
        description: 'Help Infosys clients migrate legacy backends to modern Node.js and Express REST services. Clean APIs, code reviews, and system documentation are key.',
        recruiterId: recruiter2Id,
      },
      {
        title: 'Software Engineer',
        company: 'TCS',
        location: 'Mumbai',
        salary: '₹5,00,000 - ₹8,00,000 / year',
        experience: 'Entry Level',
        jobType: 'Full-time',
        skills: ['Python', 'JavaScript', 'SQL', 'Algorithms', 'HTML5'],
        description: 'Solve complex business and client data operations using Python and front-end stacks. Perform basic bug fixes, support production pipelines, and report status.',
        recruiterId: recruiter2Id,
      },
      {
        title: 'SDE Intern',
        company: 'Accenture',
        location: 'Gurugram',
        salary: '₹45,000 / month',
        experience: 'Entry Level',
        jobType: 'Remote',
        skills: ['C++', 'Java', 'Python', 'Data Structures'],
        description: 'Gain hands-on software development experience working alongside Senior Engineers. Learn clean coding standards, agile sprint models, and build minor features.',
        recruiterId: recruiter2Id,
      },
      {
        title: 'Full Stack Developer',
        company: 'Deloitte',
        location: 'Mumbai',
        salary: '₹10,00,000 - ₹15,00,000 / year',
        experience: 'Mid Level',
        jobType: 'Contract',
        skills: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Docker'],
        description: 'Develop custom internal web utilities for tax and advisory departments. Deploy containers, connect SQL servers, and write clean administration tables.',
        recruiterId: recruiter2Id,
      },
      {
        title: 'QA Engineer',
        company: 'Wipro',
        location: 'Kolkata',
        salary: '₹5,50,000 - ₹7,50,000 / year',
        experience: 'Mid Level',
        jobType: 'Full-time',
        skills: ['Selenium', 'Manual Testing', 'Java', 'Automation', 'Jest'],
        description: 'Conduct automated and manual quality checks on international logistics client systems. Draft test suites, log tickets, and run regression test scripts.',
        recruiterId: recruiter2Id,
      },
    ]);

    console.log(`Successfully seeded ${jobs.length} job postings.`);
    console.log('Database seeding process completed successfully!');
  } catch (error) {
    console.error('Error seeding database:', error.message);
  } finally {
    // Terminate connection
    mongoose.connection.close();
    console.log('Database connection closed.');
  }
};

seedDB();
