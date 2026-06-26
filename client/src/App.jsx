import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import Auth Provider context
import { AuthProvider } from './components/AuthContext';

// Import Shared Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Import Pages
import Home from './pages/Home';
import BrowseJobs from './pages/BrowseJobs';
import JobDetails from './pages/JobDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import RecruiterDashboard from './pages/RecruiterDashboard';
import AddJob from './pages/AddJob';
import EditJob from './pages/EditJob';
import About from './pages/About';
import SavedJobs from './pages/SavedJobs';
import NotFound from './pages/NotFound';

// Global stylesheet imports
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app-wrapper">
          {/* Global Navigation Header */}
          <Navbar />
          
          {/* Main Content Area */}
          <main className="main-content">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/browse" element={<BrowseJobs />} />
              <Route path="/jobs/:id" element={<JobDetails />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/about" element={<About />} />

              {/* Candidate Only Protected Route */}
              <Route
                path="/saved"
                element={
                  <ProtectedRoute allowedRoles={['candidate']}>
                    <SavedJobs />
                  </ProtectedRoute>
                }
              />

              {/* Recruiter Only Protected Routes */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['recruiter']}>
                    <RecruiterDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/add-job"
                element={
                  <ProtectedRoute allowedRoles={['recruiter']}>
                    <AddJob />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/edit-job/:id"
                element={
                  <ProtectedRoute allowedRoles={['recruiter']}>
                    <EditJob />
                  </ProtectedRoute>
                }
              />

              {/* Fallback Route renders Custom NotFound Page */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          {/* Global Sticky Footer */}
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
