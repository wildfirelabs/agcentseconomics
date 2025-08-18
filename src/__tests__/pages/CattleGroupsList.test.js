import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import CattleGroupsList from '../../pages/CattleGroupsList';
import { mockCattleGroup } from '../../test-utils/testData';

// Mock the useCattleGroups hook
const mockFetchCattleGroups = jest.fn();
const mockDeleteCattleGroup = jest.fn();
const mockClearError = jest.fn();

jest.mock('../../hooks/useCattleGroups', () => ({
  useCattleGroups: () => ({
    cattleGroups: [],
    loading: false,
    error: null,
    fetchCattleGroups: mockFetchCattleGroups,
    deleteCattleGroup: mockDeleteCattleGroup,
    clearError: mockClearError
  })
}));

describe('CattleGroupsList', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render the page header', () => {
    render(<CattleGroupsList />);
    
    const header = screen.getByRole('heading', { level: 1 });
    expect(header).toBeInTheDocument();
    expect(header).toHaveTextContent('Cattle Groups');
  });

  it('should render the add new group button', () => {
    render(<CattleGroupsList />);
    
    const addButton = screen.getByRole('link', { name: /Add Commercial Cattle Group/i });
    expect(addButton).toBeInTheDocument();
    expect(addButton).toHaveAttribute('href', '/cattle/new');
  });

  it('should render empty state when no cattle groups', () => {
    render(<CattleGroupsList />);
    
    expect(screen.getByText(/No cattle groups defined yet/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Create Your First Cattle Group/i })).toBeInTheDocument();
  });

  it('should have proper accessibility structure', () => {
    render(<CattleGroupsList />);
    
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toBeInTheDocument();
    
    const addButton = screen.getByRole('link', { name: /Add Commercial Cattle Group/i });
    expect(addButton).toBeInTheDocument();
  });
});
