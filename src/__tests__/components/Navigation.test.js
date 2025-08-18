import React from 'react';
import { render, screen } from '@testing-library/react';
import Navigation from '../../components/Navigation';

describe('Navigation', () => {
  it('should render navigation links', () => {
    render(<Navigation />);
    
    const nav = screen.getByRole('navigation');
    expect(nav).toBeInTheDocument();
    expect(nav).toHaveClass('navigation');
  });

  it('should render AgCents Home link', () => {
    render(<Navigation />);
    
    const homeLink = screen.getByRole('link', { name: /AgCents Home/i });
    expect(homeLink).toBeInTheDocument();
    expect(homeLink).toHaveAttribute('href', '/');
    expect(homeLink).toHaveClass('nav-link');
  });

  it('should render Economics Main link', () => {
    render(<Navigation />);
    
    const economicsLink = screen.getByRole('link', { name: /Economics Main/i });
    expect(economicsLink).toBeInTheDocument();
    expect(economicsLink).toHaveAttribute('href', '/');
    expect(economicsLink).toHaveClass('nav-link');
  });

  it('should render Log Out link', () => {
    render(<Navigation />);
    
    const signOutLink = screen.getByRole('link', { name: /Log Out/i });
    expect(signOutLink).toBeInTheDocument();
    expect(signOutLink).toHaveClass('nav-link');
  });

  it('should render navigation icons', () => {
    render(<Navigation />);
    
    // Check for icons (they should be present as SVG elements)
    const navLinks = screen.getAllByRole('link');
    navLinks.forEach(link => {
      const icon = link.querySelector('.nav-icon');
      expect(icon).toBeInTheDocument();
    });
  });

  it('should have correct navigation structure', () => {
    render(<Navigation />);
    
    const navLinks = screen.getAllByRole('link');
    expect(navLinks).toHaveLength(3); // AgCents Home, Economics Main, Log Out
    
    navLinks.forEach(link => {
      expect(link).toHaveClass('nav-link');
      const icon = link.querySelector('.nav-icon');
      const text = link.querySelector('.nav-text');
      expect(icon).toBeInTheDocument();
      expect(text).toBeInTheDocument();
    });
  });

  it('should have proper accessibility attributes', () => {
    render(<Navigation />);
    
    const nav = screen.getByRole('navigation');
    expect(nav).toBeInTheDocument();
    
    const links = screen.getAllByRole('link');
    links.forEach(link => {
      expect(link).toHaveAttribute('href');
    });
  });
});
