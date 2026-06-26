import React from 'react';

const About = () => {
  return (
    <div className="about-page container page-padding">
      <div className="about-card card">
        <div className="about-header text-center">
          <h2>About JobHub</h2>
          <p className="lead-text">Connecting Professional Opportunities & Talent Seamlessly</p>
        </div>

        <hr className="divider" />

        <div className="about-body">
          <section className="about-section">
            <h3>Our Mission</h3>
            <p>
              JobHub was designed to act as a bridging platform between ambitious professionals seeking their next career steps and recruiters looking for highly-qualified team members. Inspired by modern workspace dynamics, JobHub brings simplicity, responsiveness, and efficiency back to the job application workflow.
            </p>
          </section>

          <section className="about-section">
            <h3>Key Offerings</h3>
            <div className="offerings-grid">
              <div className="offering-item">
                <span className="offering-icon">🔍</span>
                <h4>Smart Filters</h4>
                <p>Narrow down your search by job type, experience level, location, or company instantly.</p>
              </div>
              <div className="offering-item">
                <span className="offering-icon">⭐</span>
                <h4>Bookmarks & Saves</h4>
                <p>Save job listings locally to review and apply when you are ready.</p>
              </div>
              <div className="offering-item">
                <span className="offering-icon">💼</span>
                <h4>Recruiter Board</h4>
                <p>Recruiters can list, edit, and terminate job postings with a dedicated dashboard.</p>
              </div>
              <div className="offering-item">
                <span className="offering-icon">🔒</span>
                <h4>JWT Protection</h4>
                <p>Secure login system leveraging JSON Web Tokens for clean session validation.</p>
              </div>
            </div>
          </section>

          <section className="about-section text-center core-values">
            <h3>Core Values</h3>
            <p><strong>Professionalism:</strong> Delivering a theme and interface resembling high-end networks.</p>
            <p><strong>Simplicity:</strong> Focus on clean, modular, and beginner-friendly code suitable for entry-level developers.</p>
            <p><strong>Speed:</strong> Zero clutter, fast operations, direct API transactions.</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;
