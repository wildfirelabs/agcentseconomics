// Test data for cattle groups
export const mockCattleGroup = {
  id: '123e4567-e89b-12d3-a456-426614174000',
  name: 'Test Cattle Group',
  ownership: 'Cow-Calf',
  heiferRetention: 20,
  created_at: '2024-01-15T10:00:00Z',
  updated_at: '2024-01-15T10:00:00Z',
  initialInventory: {
    cows: { qty: 100, startingWeight: 1200, matureWeight: 1400, purchaseQty: 0, purchaseDate: '', percentOfCows: 100, hasCalves: true },
    youngCows: { qty: 20, startingWeight: 800, matureWeight: 1200, purchaseQty: 0, purchaseDate: '', percentOfCows: 20, hasCalves: false },
    bredHeifers: { qty: 15, startingWeight: 700, matureWeight: 1100, purchaseQty: 0, purchaseDate: '', percentOfCows: 15, hasCalves: false },
    replacementHeifers: { qty: 10, startingWeight: 600, matureWeight: 1000, purchaseQty: 0, purchaseDate: '', percentOfCows: 10, hasCalves: false },
    calves: { qty: 80, startingWeight: 100, matureWeight: 800, purchaseQty: 0, purchaseDate: '', percentOfCows: 80, hasCalves: false },
    heiferCalves: { qty: 40, startingWeight: 100, matureWeight: 800, purchaseQty: 0, purchaseDate: '', percentOfCows: 40, hasCalves: false },
    steerCalves: { qty: 40, startingWeight: 100, matureWeight: 800, purchaseQty: 0, purchaseDate: '', percentOfCows: 40, hasCalves: false },
    yearlingBulls: { qty: 5, startingWeight: 800, matureWeight: 1200, purchaseQty: 0, purchaseDate: '', percentOfCows: 5, hasCalves: false },
    bulls: { qty: 3, startingWeight: 1500, matureWeight: 2000, purchaseQty: 0, purchaseDate: '', percentOfCows: 3, hasCalves: false }
  },
  breeding: {
    breedingDate: '6/1',
    gestationPeriod: 283,
    liveCalvingFirstCalf: 86.5,
    calvingDate: '3/15',
    liveCalvingSecondCalf: 80,
    weaningRate: 75,
    liveCalvingOlderCows: 96.0,
    poundsWeanedPerExposedFemale: 500,
    newbornWeight: 75,
    percentFemale: 51.5,
    calfDeathsCalvingWeaning: 4,
    otherDeathLoss: 3.5,
    timeToWeaning: 7
  },
  dryLot: {
    enabled: true,
    afterGrazingPeriod: 60,
    deathLoss: 7.0
  },
  weaningWeight: {
    steerCalves: { avgWeight: 600, avgDailyGain: 2.5 },
    heiferCalves: { avgWeight: 500, avgDailyGain: 2.0 }
  },
  cullSale: {
    cullCowsWithoutPregnancy: true,
    cullDate: '10/14',
    cows: { percentPerYear: 15, date: '7/1', yearsOfAge: 10 },
    matureBulls: { date: '7/1', yearsOfAge: 7 },
    calves: { date: '10/15' }
  }
};

export const mockDBData = {
  id: '123e4567-e89b-12d3-a456-426614174000',
  name: 'Test Cattle Group',
  ownership: 'Cow-Calf',
  heifer_retention: 20,
  created_at: '2024-01-15T10:00:00Z',
  updated_at: '2024-01-15T10:00:00Z',
  cattle_inventory: [
    { id: '1', cattle_group_id: '123e4567-e89b-12d3-a456-426614174000', category: 'cows', quantity: 100, starting_weight: 1200, mature_weight: 1400, purchase_quantity: 0, purchase_date: '', percent_of_cows: 100, has_calves: true },
    { id: '2', cattle_group_id: '123e4567-e89b-12d3-a456-426614174000', category: 'youngCows', quantity: 20, starting_weight: 800, mature_weight: 1200, purchase_quantity: 0, purchase_date: '', percent_of_cows: 20, has_calves: false }
  ],
  cattle_breeding: [
    { id: '1', cattle_group_id: '123e4567-e89b-12d3-a456-426614174000', breeding_date: '6/1', gestation_period: 283, live_calving_first_calf: 86.5, calving_date: '3/15', live_calving_second_calf: 80, weaning_rate: 75, live_calving_older_cows: 96.0, pounds_weaned_per_exposed_female: 500, newborn_weight: 75, percent_female: 51.5, calf_deaths_calving_weaning: 4, other_death_loss: 3.5, time_to_weaning: 7 }
  ],
  cattle_dry_lot: [
    { id: '1', cattle_group_id: '123e4567-e89b-12d3-a456-426614174000', enabled: true, after_grazing_period: 60, death_loss: 7.0 }
  ],
  cattle_weaning_weight: [
    { id: '1', cattle_group_id: '123e4567-e89b-12d3-a456-426614174000', category: 'steerCalves', avg_weight: 600, avg_daily_gain: 2.5 },
    { id: '2', cattle_group_id: '123e4567-e89b-12d3-a456-426614174000', category: 'heiferCalves', avg_weight: 500, avg_daily_gain: 2.0 }
  ],
  cattle_cull_sale: [
    { id: '1', cattle_group_id: '123e4567-e89b-12d3-a456-426614174000', cull_cows_without_pregnancy: true, cull_date: '10/14', cows_percent_per_year: 15, cows_date: '7/1', cows_years_of_age: 10, mature_bulls_date: '7/1', mature_bulls_years_of_age: 7, calves_date: '10/15' }
  ]
};

export const mockSupabaseResponse = {
  data: [mockDBData],
  error: null
};

export const mockSupabaseError = {
  data: null,
  error: { message: 'Database error', code: 'PGRST116' }
};
