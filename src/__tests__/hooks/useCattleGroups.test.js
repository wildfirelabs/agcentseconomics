import { renderHook, act } from '@testing-library/react';
import { useCattleGroups } from '../../hooks/useCattleGroups';

// Mock the supabase module with proper method chaining
jest.mock('../../lib/supabase', () => ({
  supabase: {
    from: jest.fn(() => ({
      select: jest.fn(() => ({
        eq: jest.fn(() => ({
          single: jest.fn(() => Promise.resolve({ data: null, error: null }))
        })),
        order: jest.fn(() => Promise.resolve({ data: [], error: null }))
      })),
      insert: jest.fn(() => ({
        select: jest.fn(() => ({
          single: jest.fn(() => Promise.resolve({ data: { id: 'test-id' }, error: null }))
        }))
      })),
      update: jest.fn(() => ({
        eq: jest.fn(() => Promise.resolve({ data: null, error: null }))
      })),
      upsert: jest.fn(() => Promise.resolve({ data: null, error: null })),
      delete: jest.fn(() => ({
        eq: jest.fn(() => Promise.resolve({ data: null, error: null }))
      }))
    }))
  }
}));

// Mock the utils module
jest.mock('../../utils/cattleDataUtils', () => ({
  transformFormDataToDB: jest.fn(() => ({
    mainData: { name: 'Test', ownership: 'Cow-Calf', heifer_retention: 20 },
    initialInventory: [],
    breeding: [],
    dryLot: [],
    weaningWeight: [],
    cullSale: []
  })),
  transformDBDataToForm: jest.fn(() => ({
    id: 'test-id',
    name: 'Test Group',
    ownership: 'Cow-Calf',
    heiferRetention: 20,
    initialInventory: {},
    breeding: {},
    dryLot: {},
    weaningWeight: {},
    cullSale: {}
  }))
}));

describe('useCattleGroups', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('initial state', () => {
    it('should have correct initial state', async () => {
      const { result } = renderHook(() => useCattleGroups());

      // Wait for the useEffect to complete
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });

      expect(result.current.cattleGroups).toEqual([]);
      expect(result.current.loading).toBe(false);
      expect(result.current.error).toBe(null);
      expect(typeof result.current.fetchCattleGroups).toBe('function');
      expect(typeof result.current.createCattleGroup).toBe('function');
      expect(typeof result.current.updateCattleGroup).toBe('function');
      expect(typeof result.current.deleteCattleGroup).toBe('function');
      expect(typeof result.current.getCattleGroup).toBe('function');
    });
  });

  describe('fetchCattleGroups', () => {
    it('should call supabase with correct parameters', async () => {
      const { result } = renderHook(() => useCattleGroups());
      const mockSupabase = require('../../lib/supabase').supabase;

      await act(async () => {
        await result.current.fetchCattleGroups();
      });

      expect(mockSupabase.from).toHaveBeenCalledWith('cattle_groups');
    });
  });

  describe('createCattleGroup', () => {
    it('should call transformFormDataToDB with form data', async () => {
      const { result } = renderHook(() => useCattleGroups());
      const mockTransformFormDataToDB = require('../../utils/cattleDataUtils').transformFormDataToDB;
      const testData = { name: 'Test Group', ownership: 'Cow-Calf' };

      await act(async () => {
        await result.current.createCattleGroup(testData);
      });

      expect(mockTransformFormDataToDB).toHaveBeenCalledWith(testData);
    });
  });

  describe('updateCattleGroup', () => {
    it('should call transformFormDataToDB with form data', async () => {
      const { result } = renderHook(() => useCattleGroups());
      const mockTransformFormDataToDB = require('../../utils/cattleDataUtils').transformFormDataToDB;
      const testData = { name: 'Updated Group', ownership: 'Cow-Calf' };

      await act(async () => {
        await result.current.updateCattleGroup('test-id', testData);
      });

      expect(mockTransformFormDataToDB).toHaveBeenCalledWith(testData);
    });
  });

  describe('deleteCattleGroup', () => {
    it('should call supabase delete with correct id', async () => {
      const { result } = renderHook(() => useCattleGroups());
      const mockSupabase = require('../../lib/supabase').supabase;

      await act(async () => {
        await result.current.deleteCattleGroup('test-id');
      });

      expect(mockSupabase.from).toHaveBeenCalledWith('cattle_groups');
    });
  });

  describe('getCattleGroup', () => {
    it('should call supabase with correct parameters', async () => {
      const { result } = renderHook(() => useCattleGroups());
      const mockSupabase = require('../../lib/supabase').supabase;

      await act(async () => {
        await result.current.getCattleGroup('test-id');
      });

      expect(mockSupabase.from).toHaveBeenCalledWith('cattle_groups');
    });
  });
});



