import React from 'react';
import '../styles/Button.css';

const Button = ({ children, variant = 'grey', onClick, className = '', ...props }) => {
  return (
    <button 
      className={`content-button ${variant} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
