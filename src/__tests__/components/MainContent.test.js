import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import MainContent from '../../components/MainContent';

// Mock the Button component
jest.mock('../../components/Button', () => {
  return function MockButton({ children, variant, onClick, ...props }) {
    return (
      <button 
        className={`button ${variant || 'grey'}`} 
        onClick={onClick}
        {...props}
      >
        {children}
      </button>
    );
  };
});

describe('MainContent', () => {
  it('should render the main content container', () => {
    render(<MainContent />);
    
    const container = screen.getByRole('main');
    expect(container).toBeInTheDocument();
    expect(container).toHaveClass('main-content');
  });

  it('should render the content container', () => {
    render(<MainContent />);
    
    const contentContainer = screen.getByTestId('content-container');
    expect(contentContainer).toBeInTheDocument();
    expect(contentContainer).toHaveClass('content-container');
  });

  it('should render left column sections', () => {
    render(<MainContent />);
    
    // Check for left column sections
    expect(screen.getByText('Product Prices')).toBeInTheDocument();
    expect(screen.getByText('Value Streams')).toBeInTheDocument();
    expect(screen.getByText('Costs')).toBeInTheDocument();
  });

  it('should render right column sections', () => {
    render(<MainContent />);
    
    // Check for right column sections
    expect(screen.getByText('Scenarios')).toBeInTheDocument();
    expect(screen.getByText('Results')).toBeInTheDocument();
  });

  it('should render all buttons in left column', () => {
    render(<MainContent />);
    
    // Product Prices section
    expect(screen.getByRole('button', { name: 'Price Forecasts' })).toBeInTheDocument();
    
    // Value Streams section
    expect(screen.getByRole('button', { name: 'Land' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Cattle' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Crops' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Other Income' })).toBeInTheDocument();
    
    // Costs section
    expect(screen.getByRole('button', { name: 'Overhead' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Other Expenses' })).toBeInTheDocument();
  });

  it('should render all buttons in right column', () => {
    render(<MainContent />);
    
    // Scenarios section
    expect(screen.getByRole('button', { name: 'Scenario Set-Up' })).toBeInTheDocument();
    
    // Results section
    expect(screen.getByRole('button', { name: 'Run Analysis' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Saved Results' })).toBeInTheDocument();
  });

  it('should have correct button variants', () => {
    render(<MainContent />);
    
    // Grey buttons (default)
    const greyButtons = screen.getAllByRole('button').filter(button => 
      button.className.includes('grey')
    );
    expect(greyButtons.length).toBeGreaterThan(0);
    
    // Green buttons
    const greenButtons = screen.getAllByRole('button').filter(button => 
      button.className.includes('green')
    );
    expect(greenButtons.length).toBeGreaterThan(0);
  });

  it('should have proper section structure', () => {
    render(<MainContent />);
    
    const sections = screen.getAllByRole('heading', { level: 2 });
    expect(sections).toHaveLength(5); // 5 sections total
    
    // Check that sections have the correct parent classes
    const leftSections = document.querySelectorAll('.left-section h2');
    const rightSections = document.querySelectorAll('.right-section h2');
    expect(leftSections.length + rightSections.length).toBe(5);
  });

  it('should have proper grid layout classes', () => {
    render(<MainContent />);
    
    const contentContainer = screen.getByTestId('content-container');
    expect(contentContainer).toHaveClass('content-container');
    
    const columns = contentContainer.querySelectorAll('.content-column');
    expect(columns).toHaveLength(2); // Left and right columns
  });

  it('should render Cattle button as a link', () => {
    render(<MainContent />);
    
    const cattleLink = screen.getByRole('link', { name: 'Cattle' });
    expect(cattleLink).toBeInTheDocument();
    expect(cattleLink).toHaveAttribute('href', '/cattle');
  });

  it('should have proper accessibility structure', () => {
    render(<MainContent />);
    
    const main = screen.getByRole('main');
    expect(main).toBeInTheDocument();
    
    const headings = screen.getAllByRole('heading', { level: 2 });
    headings.forEach(heading => {
      expect(heading).toBeInTheDocument();
    });
    
    const buttons = screen.getAllByRole('button');
    buttons.forEach(button => {
      expect(button.textContent).toBeTruthy();
    });
  });
});
