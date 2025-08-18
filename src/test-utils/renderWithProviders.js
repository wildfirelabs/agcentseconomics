import React from 'react';
import { render } from '@testing-library/react';

// Mock BrowserRouter for testing
const MockBrowserRouter = ({ children }) => <div data-testid="router">{children}</div>;

// Custom render function that includes providers
export function renderWithProviders(ui, { route = '/' } = {}) {
  window.history.pushState({}, 'Test page', route);

  return render(
    <MockBrowserRouter>
      {ui}
    </MockBrowserRouter>
  );
}

// Re-export everything
export * from '@testing-library/react';
