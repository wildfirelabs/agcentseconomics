import React from 'react';
import { FaHome, FaDollarSign, FaSignOutAlt } from 'react-icons/fa';
import '../styles/Navigation.css';

const Navigation = () => {
  return (
    <nav className="navigation">
      <div className="nav-links">
        <a href="/" className="nav-link">
          <FaHome className="nav-icon" />
          <span className="nav-text">AgCents Home</span>
        </a>
        <a href="/" className="nav-link">
          <FaDollarSign className="nav-icon" />
          <span className="nav-text">Economics Main</span>
        </a>
      </div>
      <div className="nav-footer">
        <a href="#" className="nav-link">
          <FaSignOutAlt className="nav-icon" />
          <span className="nav-text">Log Out</span>
        </a>
      </div>
    </nav>
  );
};

export default Navigation;
