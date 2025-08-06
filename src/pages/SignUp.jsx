import React, { useState } from 'react';
import './Auth.css';
import axios from 'axios';

const SignUp = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let url = "";

    if (form.role === "student") {
      url = "http://localhost:8081/api/students/register";
    } else if (form.role === "teacher") {
      url = "http://localhost:8081/api/teachers/register";
    } else if (form.role === "admin") {
      url = "http://localhost:8081/api/admins/register";
    } else {
      alert("Please select a valid role.");
      return;
    }

    try {
      const res = await axios.post(url, {
        name: form.name,
        email: form.email,
        password: form.password
      });

      alert(`${form.role} registered successfully!`);
      console.log(res.data);
    } catch (err) {
      console.error(err);
      alert("Registration failed. Please try again.");
    }
  };

  return (
    <div className="auth-form-container">
      <h2>Sign Up</h2>
      <form className="auth-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          required
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          required
          onChange={handleChange}
        />
        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          required
        >
          <option value="">Select Role</option>
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
          <option value="admin">Admin</option>
        </select>
        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default SignUp;
