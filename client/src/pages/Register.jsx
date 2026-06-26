import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../services/authService';
import { useAuth } from '../components/AuthContext';

const Register = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('candidate');
  
  // Validation states
  const [nameError, setNameError] = useState(null);
  const [emailError, setEmailError] = useState(null);
  const [passwordError, setPasswordError] = useState(null);
  const [generalError, setGeneralError] = useState(null);
  const [loading, setLoading] = useState(false);

  // Form validation handler
  const validateForm = () => {
    let isValid = true;
    
    if (!name.trim()) {
      setNameError('Full name is required.');
      isValid = false;
    } else {
      setNameError(null);
    }

    if (!email) {
      setEmailError('Email address is required.');
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError('Please enter a valid email address.');
      isValid = false;
    } else {
      setEmailError(null);
    }

    if (!password) {
      setPasswordError('Password is required.');
      isValid = false;
    } else if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters.');
      isValid = false;
    } else {
      setPasswordError(null);
    }

    return isValid;
  };

  // Form submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      setGeneralError(null);

      const res = await registerUser({ name, email, password, role });
      
      login(res.data, res.data.token);

      navigate('/browse');
    } catch (err) {
      setGeneralError(err.message || 'Registration failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page-enhanced container page-padding">
      <div className="auth-card-enhanced card">
        <div className="auth-header text-center">
          <h2>Create Your Account</h2>
          <p>Join a community of professionals across India</p>
        </div>

        {generalError && <div className="alert alert-error mb-20">{generalError}</div>}

        <form onSubmit={handleSubmit} className="auth-form-enhanced">
          
          <div className="form-group-icon">
            <label htmlFor="name">Full Name</label>
            <div className="input-icon-wrapper">
              <span className="input-inside-icon">👤</span>
              <input
                id="name"
                type="text"
                className={`form-control form-control-icon ${nameError ? 'is-invalid' : ''}`}
                placeholder="e.g. Rahul Kumar"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (nameError) setNameError(null);
                }}
              />
            </div>
            {nameError && <span className="inline-validation-error">{nameError}</span>}
          </div>

          <div className="form-group-icon">
            <label htmlFor="email">Email Address</label>
            <div className="input-icon-wrapper">
              <span className="input-inside-icon">✉️</span>
              <input
                id="email"
                type="email"
                className={`form-control form-control-icon ${emailError ? 'is-invalid' : ''}`}
                placeholder="e.g. rahul@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError(null);
                }}
              />
            </div>
            {emailError && <span className="inline-validation-error">{emailError}</span>}
          </div>

          <div className="form-group-icon">
            <label htmlFor="password">Password</label>
            <div className="input-icon-wrapper">
              <span className="input-inside-icon">🔒</span>
              <input
                id="password"
                type="password"
                className={`form-control form-control-icon ${passwordError ? 'is-invalid' : ''}`}
                placeholder="Min. 6 characters"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (passwordError) setPasswordError(null);
                }}
              />
            </div>
            {passwordError && <span className="inline-validation-error">{passwordError}</span>}
          </div>

          {/* Premium Profile Selector Card Pills */}
          <div className="form-group">
            <label>Select Your Profile Type</label>
            <div className="role-selector-container-enhanced">
              <div 
                className={`role-pill-enhanced ${role === 'candidate' ? 'active' : ''}`}
                onClick={() => setRole('candidate')}
              >
                <div className="pill-icon-enhanced">🎓</div>
                <div className="pill-details-enhanced">
                  <h4>Candidate</h4>
                  <p>Apply for jobs</p>
                </div>
              </div>
              
              <div 
                className={`role-pill-enhanced ${role === 'recruiter' ? 'active' : ''}`}
                onClick={() => setRole('recruiter')}
              >
                <div className="pill-icon-enhanced">💼</div>
                <div className="pill-details-enhanced">
                  <h4>Recruiter</h4>
                  <p>Hire talent</p>
                </div>
              </div>
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-full-width btn-lg mt-15" disabled={loading}>
            {loading ? 'Registering...' : 'Agree & Join'}
          </button>
        </form>

        <div className="auth-footer text-center">
          <p>
            Already on JobHub? <Link to="/login" className="auth-link">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
