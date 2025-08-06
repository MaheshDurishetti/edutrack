import React, { useState } from 'react';
import logo from '../assets/react.svg';
import '../App.css';
import { Link } from 'react-router-dom';

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar-simple">
      <div className="navbar-simple__left">
        <img src={logo} alt="EduTrack Logo" className="navbar-simple__logo" />
        <span className="navbar-simple__brand">EduTrack</span>
      </div>
      
      <button 
        className="navbar-simple__hamburger"
        onClick={toggleMenu}
      >
        ☰
      </button>
      
      <ul className={`navbar-simple__links ${isMenuOpen ? 'active' : ''}`}>
        <li><Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link></li>
        <li><a href="#courses" onClick={() => setIsMenuOpen(false)}>Courses</a></li>
        <li><a href="#about" onClick={() => setIsMenuOpen(false)}>About</a></li>
        <li><a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a></li>
        <li><Link to="/register" onClick={() => setIsMenuOpen(false)}>Register</Link></li>
      </ul>
    </nav>
  );
};

export default NavBar;