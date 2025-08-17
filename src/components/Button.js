import React from 'react';
import '../styles/Button.css';

const Button = ({ children, variant = 'grey', onClick, className = '' }) => {
  return (
    <button 
      className={`content-button ${variant} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
