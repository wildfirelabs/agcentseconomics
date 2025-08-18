import { render, screen } from '@testing-library/react';
import App from './App';

test('renders AgCents Economics header', () => {
  render(<App />);
  const headerElement = screen.getByText(/AgCents Economics/i);
  expect(headerElement).toBeInTheDocument();
});

test('renders navigation with AgCents Home link', () => {
  render(<App />);
  const navLink = screen.getByRole('link', { name: /AgCents Home/i });
  expect(navLink).toBeInTheDocument();
});

test('renders navigation with Economics Main link', () => {
  render(<App />);
  const navLink = screen.getByRole('link', { name: /Economics Main/i });
  expect(navLink).toBeInTheDocument();
});

test('renders routes container', () => {
  render(<App />);
  const routesContainer = screen.getByTestId('routes');
  expect(routesContainer).toBeInTheDocument();
});
