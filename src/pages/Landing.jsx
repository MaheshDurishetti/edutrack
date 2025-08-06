import React from 'react';
import studentImg from '../assets/Student.jpg';
import './Landing.css';

const courses = [
  { name: 'Java', description: 'Object-oriented programming language.' },
  { name: 'Python', description: 'Popular for AI, ML, and scripting.' },
  { name: 'MERN', description: 'Full-stack web development (MongoDB, Express, React, Node).' },
  { name: 'Data Structures', description: 'Learn about arrays, trees, graphs, and more.' },
  { name: 'C++', description: 'Powerful language for system/software development.' },
  { name: 'Web Development', description: 'HTML, CSS, JavaScript, and modern frameworks.' },
];

const Landing = () => {
  return (
    <div>
      <div className="landing">
        <div className="landing__content">
          <h1>Welcome to EduTrack</h1>
          <p>Your journey to smarter learning starts here. Track your progress, explore new courses, and achieve your goals with EduTrack.</p>
          <button className="landing__cta">Get Started</button>
        </div>
        <div className="landing__image-container">
          <img src={studentImg} alt="Student" className="landing__image" />
        </div>
      </div>
      <section id="courses" className="courses-section">
        <h2>Our Courses</h2>
        <div className="courses-grid">
          {courses.map((course) => (
            <div className="course-card" key={course.name}>
              <h3>{course.name}</h3>
              <p>{course.description}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="about" className="about-section">
        <h2>About EduTrack</h2>
        <p className="about-section__desc">
          EduTrack is your companion in the world of learning. We help students and professionals track their progress, discover new skills, and achieve their educational goals. Our platform offers a variety of courses, interactive content, and a supportive community to help you succeed.
        </p>
      </section>
      <section id="contact" className="contact-section">
        <h2>Contact Us</h2>
        <div className="contact-section__info">
          <div className="contact-section__details">
            <p><strong>Address:</strong> 123 Learning Lane, Knowledge City, 456789</p>
            <p><strong>Mobile:</strong> +91 98765 43210, +91 91234 56789</p>
            <p><strong>WhatsApp:</strong> +91 90000 11111</p>
            <p><strong>Email:</strong> support@edutrack.com</p>
            <p><strong>Support Email:</strong> help@edutrack.com</p>
            <p><strong>Office Hours:</strong> Mon - Fri, 9:00 AM - 6:00 PM</p>
          </div>
          <div className="contact-section__socials">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
        <form className="contact-section__form" onSubmit={e => e.preventDefault()}>
          <h3>Send us a message</h3>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="4" required></textarea>
          <button type="submit">Send</button>
        </form>
      </section>
    </div>
  );
};

export default Landing;