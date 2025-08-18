import {
  transformFormDataToDB,
  transformDBDataToForm,
  validateCattleGroup,
  getDefaultFormData
} from '../../utils/cattleDataUtils';
import { mockCattleGroup, mockDBData } from '../../test-utils/testData';

// Mock the supabase module
jest.mock('../../lib/supabase', () => ({
  supabase: {
    from: jest.fn()
  }
}));

describe('cattleDataUtils', () => {
  describe('getDefaultFormData', () => {
    it('should return the correct default form data structure', () => {
      const defaultData = getDefaultFormData();
      
      expect(defaultData).toHaveProperty('name', '');
      expect(defaultData).toHaveProperty('ownership', 'Cow-Calf');
      expect(defaultData).toHaveProperty('heiferRetention', 20);
      expect(defaultData).toHaveProperty('initialInventory');
      expect(defaultData).toHaveProperty('breeding');
      expect(defaultData).toHaveProperty('dryLot');
      expect(defaultData).toHaveProperty('weaningWeight');
      expect(defaultData).toHaveProperty('cullSale');
      
      // Check initialInventory structure
      expect(defaultData.initialInventory).toHaveProperty('cows');
      expect(defaultData.initialInventory.cows).toHaveProperty('qty', 0);
      expect(defaultData.initialInventory.cows).toHaveProperty('purchaseQty', 0);
      expect(defaultData.initialInventory.cows).toHaveProperty('purchaseDate', '');
    });
  });

  describe('transformFormDataToDB', () => {
    it('should transform form data to database format correctly', () => {
      const result = transformFormDataToDB(mockCattleGroup);
      
      expect(result).toHaveProperty('mainData');
      expect(result).toHaveProperty('initialInventory');
      expect(result).toHaveProperty('breeding');
      expect(result).toHaveProperty('dryLot');
      expect(result).toHaveProperty('weaningWeight');
      expect(result).toHaveProperty('cullSale');
      
      // Check main data
      expect(result.mainData).toEqual({
        name: mockCattleGroup.name,
        ownership: mockCattleGroup.ownership,
        heifer_retention: mockCattleGroup.heiferRetention
      });
      
      // Check inventory transformation
      expect(result.initialInventory).toHaveLength(9); // All 9 categories
      const cowsInventory = result.initialInventory.find(item => item.category === 'cows');
      expect(cowsInventory).toEqual({
        category: 'cows',
        quantity: 100,
        starting_weight: 1200,
        mature_weight: 1400,
        purchase_quantity: 0,
        purchase_date: '',
        percent_of_cows: 100,
        has_calves: true
      });
    });

    it('should handle empty form data with defaults', () => {
      const emptyData = {
        name: '',
        ownership: 'Cow-Calf',
        heiferRetention: 20,
        initialInventory: {},
        breeding: null,
        dryLot: null,
        weaningWeight: {},
        cullSale: null
      };
      
      const result = transformFormDataToDB(emptyData);
      
      expect(result.mainData.name).toBe('');
      expect(result.initialInventory).toHaveLength(0); // Empty object returns empty array
      expect(result.breeding).toBe(null);
      expect(result.dryLot).toBe(null);
      expect(result.weaningWeight).toHaveLength(0);
      expect(result.cullSale).toBe(null);
    });
  });

  describe('transformDBDataToForm', () => {
    it('should transform database data to form format correctly', () => {
      const result = transformDBDataToForm(mockDBData);
      
      expect(result).toHaveProperty('id', mockDBData.id);
      expect(result).toHaveProperty('name', mockDBData.name);
      expect(result).toHaveProperty('ownership', mockDBData.ownership);
      expect(result).toHaveProperty('heiferRetention', mockDBData.heifer_retention);
      expect(result).toHaveProperty('initialInventory');
      expect(result).toHaveProperty('breeding');
      expect(result).toHaveProperty('dryLot');
      expect(result).toHaveProperty('weaningWeight');
      expect(result).toHaveProperty('cullSale');
      
      // Check inventory transformation
      expect(result.initialInventory.cows).toEqual({
        qty: 100,
        startingWeight: 1200,
        matureWeight: 1400,
        purchaseQty: 0,
        purchaseDate: '',
        percentOfCows: 100,
        hasCalves: true
      });
    });

    it('should handle missing database data with fallbacks', () => {
      const incompleteData = {
        id: '123',
        name: 'Test Group',
        ownership: 'Cow-Calf'
        // Missing other properties
      };
      
      const result = transformDBDataToForm(incompleteData);
      
      expect(result.name).toBe('Test Group');
      expect(result.heiferRetention).toBe(20); // Default value
      expect(result.initialInventory.cows.qty).toBe(0); // Default value
      expect(result.breeding).toBeDefined(); // Should have default breeding structure
    });

    it('should handle null or undefined database data', () => {
      // Test with undefined
      const undefinedData = undefined;
      const result1 = transformDBDataToForm(undefinedData);
      expect(result1).toBeDefined();
      expect(result1.name).toBe('');
      expect(result1.ownership).toBe('Cow-Calf');
      
      // Test with null
      const nullData = null;
      const result2 = transformDBDataToForm(nullData);
      expect(result2).toBeDefined();
      expect(result2.name).toBe('');
      expect(result2.ownership).toBe('Cow-Calf');
    });
  });

  describe('validateCattleGroup', () => {
    it('should return empty object for valid cattle group data', () => {
      const errors = validateCattleGroup(mockCattleGroup);
      expect(errors).toEqual({});
    });

    it('should return error for missing required fields', () => {
      const invalidData = {
        name: '', // Empty name
        ownership: 'Cow-Calf',
        heiferRetention: 20
      };
      
      const errors = validateCattleGroup(invalidData);
      expect(errors).toHaveProperty('name', 'Cattle group name is required');
    });

    it('should return error for invalid heifer retention percentage', () => {
      const invalidData = {
        ...mockCattleGroup,
        heiferRetention: 150 // Invalid percentage
      };
      
      const errors = validateCattleGroup(invalidData);
      expect(errors).toHaveProperty('heiferRetention', 'Heifer retention must be between 0 and 100');
    });

    it('should return error for invalid breeding data', () => {
      const invalidData = {
        ...mockCattleGroup,
        breeding: {
          ...mockCattleGroup.breeding,
          gestationPeriod: 0 // Invalid gestation period
        }
      };
      
      const errors = validateCattleGroup(invalidData);
      expect(errors).toHaveProperty('gestationPeriod', 'Gestation period must be greater than 0');
    });

    it('should return error for invalid live calving percentage', () => {
      const invalidData = {
        ...mockCattleGroup,
        breeding: {
          ...mockCattleGroup.breeding,
          liveCalvingFirstCalf: 150 // Invalid percentage
        }
      };
      
      const errors = validateCattleGroup(invalidData);
      expect(errors).toHaveProperty('liveCalvingFirstCalf', 'Live calving percentage must be between 0 and 100');
    });
  });

  describe('Edge cases and error handling', () => {
    it('should handle undefined values in form data transformation', () => {
      const dataWithUndefined = {
        ...mockCattleGroup,
        initialInventory: {
          cows: {
            qty: undefined,
            startingWeight: null,
            matureWeight: 0,
            purchaseQty: undefined,
            purchaseDate: null,
            percentOfCows: 0,
            hasCalves: false
          }
        }
      };
      
      const result = transformFormDataToDB(dataWithUndefined);
      const cowsInventory = result.initialInventory.find(item => item.category === 'cows');
      
      expect(cowsInventory.quantity).toBe(0);
      expect(cowsInventory.starting_weight).toBe(0);
      expect(cowsInventory.purchase_quantity).toBe(0);
      expect(cowsInventory.purchase_date).toBe('');
    });

    it('should handle missing nested objects in database data', () => {
      const incompleteDBData = {
        id: '123',
        name: 'Test',
        ownership: 'Cow-Calf',
        heifer_retention: 20
        // Missing cattle_inventory, cattle_breeding, etc.
      };
      
      const result = transformDBDataToForm(incompleteDBData);
      
      expect(result.initialInventory).toBeDefined();
      expect(result.breeding).toBeDefined();
      expect(result.dryLot).toBeDefined();
      expect(result.weaningWeight).toBeDefined();
      expect(result.cullSale).toBeDefined();
      
      // Should have default values
      expect(result.initialInventory.cows.qty).toBe(0);
      expect(result.breeding).toBeDefined(); // Should have default breeding structure
    });
  });
});
