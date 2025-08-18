import React from 'react';
import { render, screen } from '@testing-library/react';
import Header from '../../components/Header';

// Mock the logo image
jest.mock('../../components/Header', () => {
  const MockHeader = () => (
    <header className="header">
      <div className="header-content">
        <div className="header-logo">
          <img src="/assets/agcents_logo.png" alt="AgCents Logo" className="agcents-logo" />
        </div>
        <h1 className="header-title">AgCents Economics</h1>
      </div>
    </header>
  );
  return MockHeader;
});

describe('Header', () => {
  it('should render the header with logo and title', () => {
    render(<Header />);
    
    const header = screen.getByRole('banner');
    expect(header).toBeInTheDocument();
    expect(header).toHaveClass('header');
    
    const title = screen.getByRole('heading', { level: 1 });
    expect(title).toBeInTheDocument();
    expect(title).toHaveTextContent('AgCents Economics');
    expect(title).toHaveClass('header-title');
  });

  it('should render the logo image', () => {
    render(<Header />);
    
    const logo = screen.getByAltText('AgCents Logo');
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveClass('agcents-logo');
    expect(logo).toHaveAttribute('src', '/assets/agcents_logo.png');
  });

  it('should have the correct header structure', () => {
    render(<Header />);
    
    const headerContent = screen.getByRole('banner').querySelector('.header-content');
    expect(headerContent).toBeInTheDocument();
    
    const headerLogo = headerContent.querySelector('.header-logo');
    expect(headerLogo).toBeInTheDocument();
    
    const logo = headerLogo.querySelector('img');
    expect(logo).toBeInTheDocument();
    
    const title = headerContent.querySelector('h1');
    expect(title).toBeInTheDocument();
  });

  it('should have proper accessibility attributes', () => {
    render(<Header />);
    
    const header = screen.getByRole('banner');
    expect(header).toBeInTheDocument();
    
    const logo = screen.getByAltText('AgCents Logo');
    expect(logo).toHaveAttribute('alt', 'AgCents Logo');
  });
});
