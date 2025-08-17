import React from 'react';
import '../styles/Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-logo">
          <img src="/assets/agcents_logo.png" alt="AgCents Logo" className="agcents-logo" />
        </div>
        <h1 className="header-title">AgCents Economics</h1>
      </div>
    </header>
  );
};

export default Header;
