// src/components/VerifyEmailSent.js
import React from 'react';
import { Link } from 'react-router-dom';
import './VerifyEmailSent.css'; // Import the CSS file
import '@fortawesome/fontawesome-free/css/all.min.css'; // Import Font Awesome CSS

const VerifyEmailSent = () => (
  <div className="verify-email-container">
    <div className="verify-email-box">
      <h2 className="verify-email-title">
        <span role="img" aria-label="checkmark">✅</span> Registration Successful
      </h2>
      <p className="verify-email-message">
        <i className="fas fa-envelope-open-text"></i> Please check your email to verify your account before logging in.
      </p>
      <Link 
        to="/" 
        className="verify-email-link"
      >
        Return to Login
      </Link>
    </div>
  </div>
);

export default VerifyEmailSent;