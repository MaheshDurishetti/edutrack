import React, { useState } from 'react';
import './Auth.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


const SignIn = () => {
  const [form, setForm] = useState({
    email: '',
    password: '',
    role: ''
  });
  const navigate = useNavigate();


 
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  
  const handleSubmit = async (e) => {
    e.preventDefault();

    let url = "";
    if (form.role === "student") {
      url = "http://localhost:8081/api/students/login";
    } else if (form.role === "teacher") {
      url = "http://localhost:8081/api/teachers/login";
    } else if (form.role === "admin") {
      url = "http://localhost:8081/api/admins/login";
    } else {
      alert("Please select a valid role.");
      return;
    }

    try {
      const response = await axios.post(url, {
        email: form.email,
        password: form.password
      });
      localStorage.setItem("user", JSON.stringify(response.data));

      alert(`${form.role} logged in successfully!`);
      console.log(response.data);

  

if (form.role === "student") {
  console.log("Navigating to /student");
  navigate('/student');
} else if (form.role === "teacher") {
  console.log("Navigating to /teacher");
  navigate('/teacher');
} else if (form.role === "admin") {
  console.log("Navigating to /admin");
  navigate('/admin');
}

      
    } catch (error) {
      console.error(error);
      alert("Login failed. Please check your credentials.");
    }
  };

  return (
    <div className="auth-form-container">
      <h2>Sign In</h2>
      <form className="auth-form" onSubmit={handleSubmit}>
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
          required
          value={form.role}
          onChange={handleChange}
        >
          <option value="">Select Role</option>
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
          <option value="admin">Admin</option>
        </select>
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default SignIn;
