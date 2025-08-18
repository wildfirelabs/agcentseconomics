import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Button from '../../components/Button';

describe('Button', () => {
  it('should render with default props', () => {
    render(<Button>Click me</Button>);
    
    const button = screen.getByRole('button', { name: 'Click me' });
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass('content-button');
    expect(button).toHaveClass('grey'); // Default variant
  });

  it('should render with different variants', () => {
    const { rerender } = render(<Button variant="green">Green Button</Button>);
    
    let button = screen.getByRole('button', { name: 'Green Button' });
    expect(button).toHaveClass('green');

    rerender(<Button variant="grey">Grey Button</Button>);
    button = screen.getByRole('button', { name: 'Grey Button' });
    expect(button).toHaveClass('grey');
  });

  it('should handle click events', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    
    const button = screen.getByRole('button', { name: 'Click me' });
    fireEvent.click(button);
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('should pass through additional props', () => {
    render(<Button data-testid="custom-button" aria-label="Custom label">Custom Button</Button>);
    
    const button = screen.getByTestId('custom-button');
    expect(button).toHaveAttribute('aria-label', 'Custom label');
  });

  it('should render children correctly', () => {
    render(
      <Button>
        <span>Icon</span>
        <span>Text</span>
      </Button>
    );
    
    const button = screen.getByRole('button');
    expect(button).toHaveTextContent('Icon');
    expect(button).toHaveTextContent('Text');
  });

  it('should apply custom className', () => {
    render(<Button className="custom-class">Custom Class Button</Button>);
    
    const button = screen.getByRole('button', { name: 'Custom Class Button' });
    expect(button).toHaveClass('custom-class');
    expect(button).toHaveClass('content-button');
    expect(button).toHaveClass('grey');
  });
});
