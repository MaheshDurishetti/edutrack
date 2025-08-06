import React from 'react';
import './TeacherDashboard.css';

const TeacherDashboard = () => {
  return (
    <div className="teacher-dashboard">
      <div className="dashboard-header">
        <h1>Teacher Dashboard</h1>
        <p>Welcome back! Manage your classes and track student progress here.</p>
      </div>
      
      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Active Classes</h3>
          <p className="stat-number">4</p>
        </div>
        <div className="stat-card">
          <h3>Total Students</h3>
          <p className="stat-number">156</p>
        </div>
        <div className="stat-card">
          <h3>Pending Assignments</h3>
          <p className="stat-number">12</p>
        </div>
        <div className="stat-card">
          <h3>Average Grade</h3>
          <p className="stat-number">78%</p>
        </div>
      </div>

      <div className="dashboard-sections">
        <div className="section-card">
          <h2>My Classes</h2>
          <div className="section-content">
            <div className="class-item">
              <h4>JavaScript Fundamentals</h4>
              <p>Students: 45 | Progress: 75%</p>
              <button className="action-btn">View Class</button>
            </div>
            <div className="class-item">
              <h4>React Basics</h4>
              <p>Students: 32 | Progress: 60%</p>
              <button className="action-btn">View Class</button>
            </div>
            <div className="class-item">
              <h4>Python for Beginners</h4>
              <p>Students: 28 | Progress: 85%</p>
              <button className="action-btn">View Class</button>
            </div>
          </div>
        </div>

        <div className="section-card">
          <h2>Recent Assignments</h2>
          <div className="section-content">
            <div className="assignment-item">
              <h4>JavaScript Quiz</h4>
              <p>Due: Tomorrow | Submissions: 15/45</p>
              <button className="action-btn">Grade Submissions</button>
            </div>
            <div className="assignment-item">
              <h4>React Project</h4>
              <p>Due: Next Week | Submissions: 8/32</p>
              <button className="action-btn">View Submissions</button>
            </div>
          </div>
        </div>

        <div className="section-card">
          <h2>Quick Actions</h2>
          <div className="section-content">
            <button className="action-btn">Create New Assignment</button>
            <button className="action-btn">Add New Student</button>
            <button className="action-btn">View Reports</button>
            <button className="action-btn">Send Announcement</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;