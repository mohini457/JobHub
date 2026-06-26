import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../services/authService';
import { useAuth } from '../components/AuthContext';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Validation errors states
  const [emailError, setEmailError] = useState(null);
  const [passwordError, setPasswordError] = useState(null);
  const [generalError, setGeneralError] = useState(null);
  const [loading, setLoading] = useState(false);

  // Form validator
  const validateForm = () => {
    let isValid = true;
    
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

      const res = await loginUser({ email, password });
      
      login(res.data, res.data.token);

      if (res.data.role === 'recruiter') {
        navigate('/dashboard');
      } else {
        navigate('/browse');
      }
    } catch (err) {
      setGeneralError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page-enhanced container page-padding">
      <div className="auth-card-enhanced card">
        <div className="auth-header text-center">
          <h2>Welcome Back</h2>
          <p>Stay updated on your professional world</p>
        </div>

        {generalError && <div className="alert alert-error mb-20">{generalError}</div>}

        <form onSubmit={handleSubmit} className="auth-form-enhanced">
          
          <div className="form-group-icon">
            <label htmlFor="email">Email Address</label>
            <div className="input-icon-wrapper">
              <span className="input-inside-icon">✉️</span>
              <input
                id="email"
                type="email"
                className={`form-control form-control-icon ${emailError ? 'is-invalid' : ''}`}
                placeholder="e.g. candidate@example.com"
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
                placeholder="Enter password..."
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (passwordError) setPasswordError(null);
                }}
              />
            </div>
            {passwordError && <span className="inline-validation-error">{passwordError}</span>}
          </div>

          <button type="submit" className="btn btn-primary btn-full-width btn-lg mt-15" disabled={loading}>
            {loading ? 'Logging in...' : 'Sign In'}
          </button>
        </form>

        <div className="auth-footer text-center">
          <p>
            New to JobHub? <Link to="/register" className="auth-link">Join now</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
