import React from 'react';
import './Auth.css';

const SignUp = () => (
  <div className="auth-form-container">
    <h2>Sign Up</h2>
    <form className="auth-form" onSubmit={e => e.preventDefault()}>
      <input type="text" placeholder="Name" required />
      <input type="email" placeholder="Email" required />
      <input type="password" placeholder="Password" required />
      <select required>
        <option value="">Select Role</option>
        <option value="student">Student</option>
        <option value="teacher">Teacher</option>
        <option value="admin">Admin</option>
      </select>
      <button type="submit">Register</button>
    </form>
  </div>
);

export default SignUp;