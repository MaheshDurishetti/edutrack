import React from 'react';
import { Link } from 'react-router-dom';
import './Register.css';

const Register = () => (
  <div className="register-container">
    <div className="register-box">
      <h2>New to EduTrack?</h2>
      <p>Create an account to start learning as a Student, Teacher, or Admin.</p>
      <Link to="/signup" className="register-btn">Sign Up</Link>
    </div>
    <div className="register-box">
      <h2>Already have an account?</h2>
      <p>Sign in to access your courses and dashboard.</p>
      <Link to="/signin" className="register-btn">Sign In</Link>
    </div>
  </div>
);

export default Register;