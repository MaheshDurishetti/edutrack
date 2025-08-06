import React from 'react';
import './Auth.css';

const SignIn = () => (
  <div className="auth-form-container">
    <h2>Sign In</h2>
    <form className="auth-form" onSubmit={e => e.preventDefault()}>
      <input type="email" placeholder="Email" required />
      <input type="password" placeholder="Password" required />
      <select required>
        <option value="">Select Role</option>
        <option value="student">Student</option>
        <option value="teacher">Teacher</option>
        <option value="admin">Admin</option>
      </select>
      <button type="submit">Login</button>
    </form>
  </div>
);

export default SignIn;