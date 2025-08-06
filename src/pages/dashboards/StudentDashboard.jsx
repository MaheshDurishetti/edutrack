import React from 'react';
import './StudentDashboard.css';

const StudentDashboard = () => {
  return (
    <div className="student-dashboard">
      <div className="dashboard-header">
        <h1>Student Dashboard</h1>
        <p>Welcome back! Track your learning progress here.</p>
      </div>
      
      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Enrolled Courses</h3>
          <p className="stat-number">5</p>
        </div>
        <div className="stat-card">
          <h3>Completed</h3>
          <p className="stat-number">2</p>
        </div>
        <div className="stat-card">
          <h3>In Progress</h3>
          <p className="stat-number">3</p>
        </div>
        <div className="stat-card">
          <h3>Average Grade</h3>
          <p className="stat-number">85%</p>
        </div>
      </div>

      <div className="dashboard-sections">
        <div className="section-card">
          <h2>My Courses</h2>
          <div className="section-content">
            <div className="course-item">
              <h4>JavaScript Fundamentals</h4>
              <p>Progress: 75%</p>
              <button className="action-btn">Continue Learning</button>
            </div>
            <div className="course-item">
              <h4>React Basics</h4>
              <p>Progress: 45%</p>
              <button className="action-btn">Continue Learning</button>
            </div>
            <div className="course-item">
              <h4>Python for Beginners</h4>
              <p>Progress: 90%</p>
              <button className="action-btn">Continue Learning</button>
            </div>
          </div>
        </div>

        <div className="section-card">
          <h2>Recent Assignments</h2>
          <div className="section-content">
            <div className="assignment-item">
              <h4>JavaScript Quiz</h4>
              <p>Due: Tomorrow</p>
              <button className="action-btn">Start Quiz</button>
            </div>
            <div className="assignment-item">
              <h4>React Project</h4>
              <p>Due: Next Week</p>
              <button className="action-btn">View Details</button>
            </div>
          </div>
        </div>

        <div className="section-card">
          <h2>Learning Progress</h2>
          <div className="section-content">
            <button className="action-btn">View Progress Report</button>
            <button className="action-btn">Download Certificate</button>
            <button className="action-btn">Study Schedule</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;