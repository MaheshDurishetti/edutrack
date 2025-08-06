import React, { useState,useEffect } from 'react';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [userName,setUserName]=useState(null);
   useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      const user=JSON.parse(userData);
      setUserName(user.name);
    }
  }, []);
  return (
    <div className="admin-dashboard">
      
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p>Welcome, {userName} Manage your platform from here.</p>
      </div>
      
      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Total Users</h3>
          <p className="stat-number">1,234</p>
        </div>
        <div className="stat-card">
          <h3>Total Courses</h3>
          <p className="stat-number">56</p>
        </div>
        <div className="stat-card">
          <h3>Active Teachers</h3>
          <p className="stat-number">23</p>
        </div>
        <div className="stat-card">
          <h3>Total Students</h3>
          <p className="stat-number">1,156</p>
        </div>
      </div>

      <div className="dashboard-sections">
        <div className="section-card">
          <h2>Manage Users</h2>
          <div className="section-content">
            <button className="action-btn">View All Users</button>
            <button className="action-btn">Add New User</button>
            <button className="action-btn">User Reports</button>
          </div>
        </div>

        <div className="section-card">
          <h2>Manage Courses</h2>
          <div className="section-content">
            <button className="action-btn">View All Courses</button>
            <button className="action-btn">Add New Course</button>
            <button className="action-btn">Course Analytics</button>
          </div>
        </div>

        <div className="section-card">
          <h2>Reports & Analytics</h2>
          <div className="section-content">
            <button className="action-btn">User Activity</button>
            <button className="action-btn">Course Performance</button>
            <button className="action-btn">System Reports</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;