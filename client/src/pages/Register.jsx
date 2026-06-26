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
  const [role, setRole] = useState('candidate'); // default role
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // Form submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password || !role) {
      setError('Please fill in all the fields.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const res = await registerUser({ name, email, password, role });
      
      // Update global AuthContext state (register returns token + user data)
      login(res.data, res.data.token);

      // Role-based redirection
      if (res.data.role === 'recruiter') {
        navigate('/dashboard');
      } else {
        navigate('/browse');
      }
    } catch (err) {
      setError(err.message || 'Registration failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page container page-padding">
      <div className="auth-card card">
        <div className="auth-header text-center">
          <h2>Create Your Account</h2>
          <p>Get the most out of your professional life</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              className="form-control"
              placeholder="e.g. John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              className="form-control"
              placeholder="e.g. johndoe@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              className="form-control"
              placeholder="Min. 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Premium Role Selector Card Pills */}
          <div className="form-group">
            <label>Select Your Profile Type</label>
            <div className="role-selector-container">
              <div 
                className={`role-pill ${role === 'candidate' ? 'active' : ''}`}
                onClick={() => setRole('candidate')}
              >
                <div className="pill-icon">🎓</div>
                <div className="pill-details">
                  <h4>Candidate</h4>
                  <p>I am looking for a job</p>
                </div>
              </div>
              
              <div 
                className={`role-pill ${role === 'recruiter' ? 'active' : ''}`}
                onClick={() => setRole('recruiter')}
              >
                <div className="pill-icon">💼</div>
                <div className="pill-details">
                  <h4>Recruiter</h4>
                  <p>I want to hire talent</p>
                </div>
              </div>
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-full-width" disabled={loading}>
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
