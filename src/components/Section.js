import React from 'react';
import '../styles/Section.css';

const Section = ({ title, children, className = '' }) => {
  return (
    <section className={`content-section ${className}`}>
      <h2 className="section-title">{title}</h2>
      <div className="section-content">
        {children}
      </div>
    </section>
  );
};

export default Section;
