// Utility functions for cattle data handling

// Transform form data to database format
export const transformFormDataToDB = (formData) => {
  const {
    initialInventory,
    breeding,
    dryLot,
    weaningWeight,
    cullSale,
    ...mainData
  } = formData;

  return {
    mainData: {
      name: mainData.name,
      ownership: mainData.ownership,
      heifer_retention: mainData.heiferRetention
    },
    initialInventory: initialInventory ? Object.entries(initialInventory).map(([category, data]) => ({
      category,
      quantity: data.qty || 0,
      starting_weight: data.startingWeight || 0,
      mature_weight: data.matureWeight || 0,
      purchase_quantity: data.purchaseQty || 0,
      purchase_date: data.purchaseDate || '',
      percent_of_cows: data.percentOfCows || 0,
      has_calves: data.hasCalves || false
    })) : [],
    breeding: breeding ? {
      breeding_date: breeding.breedingDate,
      gestation_period: breeding.gestationPeriod,
      live_calving_first_calf: breeding.liveCalvingFirstCalf,
      calving_date: breeding.calvingDate,
      live_calving_second_calf: breeding.liveCalvingSecondCalf,
      weaning_rate: breeding.weaningRate,
      live_calving_older_cows: breeding.liveCalvingOlderCows,
      pounds_weaned_per_exposed_female: breeding.poundsWeanedPerExposedFemale,
      newborn_weight: breeding.newbornWeight,
      percent_female: breeding.percentFemale,
      calf_deaths_calving_weaning: breeding.calfDeathsCalvingWeaning,
      other_death_loss: breeding.otherDeathLoss,
      time_to_weaning: breeding.timeToWeaning
    } : null,
    dryLot: dryLot ? {
      enabled: dryLot.enabled,
      after_grazing_period: dryLot.afterGrazingPeriod,
      death_loss: dryLot.deathLoss
    } : null,
    weaningWeight: weaningWeight ? Object.entries(weaningWeight).map(([category, data]) => ({
      category,
      avg_weight: data.avgWeight || 0,
      avg_daily_gain: data.avgDailyGain || 0
    })) : [],
    cullSale: cullSale && cullSale.cows && cullSale.matureBulls && cullSale.calves ? {
      cull_cows_without_pregnancy: cullSale.cullCowsWithoutPregnancy,
      cull_date: cullSale.cullDate,
      cows_percent_per_year: cullSale.cows.percentPerYear,
      cows_date: cullSale.cows.date,
      cows_years_of_age: cullSale.cows.yearsOfAge,
      mature_bulls_date: cullSale.matureBulls.date,
      mature_bulls_years_of_age: cullSale.matureBulls.yearsOfAge,
      calves_date: cullSale.calves.date
    } : null
  };
};

// Transform database data to form format
export const transformDBDataToForm = (dbData) => {
  // Handle null or undefined input
  if (!dbData) {
    return {
      id: '',
      name: '',
      ownership: 'Cow-Calf',
      heiferRetention: 20,
      created_at: '',
      updated_at: '',
      initialInventory: {
        cows: { qty: 0, startingWeight: 0, matureWeight: 0, purchaseQty: 0, purchaseDate: '' },
        youngCows: { qty: 0, startingWeight: 0, matureWeight: 0, purchaseQty: 0, purchaseDate: '' },
        bredHeifers: { qty: 0, startingWeight: 0, matureWeight: 0, purchaseQty: 0, purchaseDate: '' },
        replacementHeifers: { qty: 0, startingWeight: 0, matureWeight: 0, purchaseQty: 0, purchaseDate: '', percentOfCows: 0 },
        calves: { qty: 0, startingWeight: 0, matureWeight: 0, purchaseQty: 0, purchaseDate: '', hasCalves: true },
        heiferCalves: { qty: 0, startingWeight: 0, matureWeight: 0, purchaseQty: 0, purchaseDate: '' },
        steerCalves: { qty: 0, startingWeight: 0, matureWeight: 0, purchaseQty: 0, purchaseDate: '' },
        yearlingBulls: { qty: 0, startingWeight: 0, matureWeight: 0, purchaseQty: 0, purchaseDate: '' },
        bulls: { qty: 0, startingWeight: 0, matureWeight: 0, purchaseQty: 0, purchaseDate: '' }
      },
      breeding: {
        breedingDate: '6/1',
        gestationPeriod: 283,
        liveCalvingFirstCalf: 86.5,
        calvingDate: '',
        liveCalvingSecondCalf: 80,
        weaningRate: '',
        liveCalvingOlderCows: 96.0,
        poundsWeanedPerExposedFemale: '',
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
        steerCalves: { avgWeight: 600, avgDailyGain: '' },
        heiferCalves: { avgWeight: 500, avgDailyGain: '' }
      },
      cullSale: {
        cullCowsWithoutPregnancy: true,
        cullDate: '10/14',
        cows: { percentPerYear: 0, date: '7/1', yearsOfAge: 10 },
        matureBulls: { date: '7/1', yearsOfAge: 7 },
        calves: { date: '10/15' }
      }
    };
  }

  const transformed = {
    id: dbData.id,
    name: dbData.name || '',
    ownership: dbData.ownership || 'Cow-Calf',
    heiferRetention: dbData.heifer_retention || 20,
    created_at: dbData.created_at,
    updated_at: dbData.updated_at
  };

  // Transform inventory data with fallback
  transformed.initialInventory = {
    cows: { qty: 0, startingWeight: 0, matureWeight: 0, purchaseQty: 0, purchaseDate: '' },
    youngCows: { qty: 0, startingWeight: 0, matureWeight: 0, purchaseQty: 0, purchaseDate: '' },
    bredHeifers: { qty: 0, startingWeight: 0, matureWeight: 0, purchaseQty: 0, purchaseDate: '' },
    replacementHeifers: { qty: 0, startingWeight: 0, matureWeight: 0, purchaseQty: 0, purchaseDate: '', percentOfCows: 0 },
    calves: { qty: 0, startingWeight: 0, matureWeight: 0, purchaseQty: 0, purchaseDate: '', hasCalves: true },
    heiferCalves: { qty: 0, startingWeight: 0, matureWeight: 0, purchaseQty: 0, purchaseDate: '' },
    steerCalves: { qty: 0, startingWeight: 0, matureWeight: 0, purchaseQty: 0, purchaseDate: '' },
    yearlingBulls: { qty: 0, startingWeight: 0, matureWeight: 0, purchaseQty: 0, purchaseDate: '' },
    bulls: { qty: 0, startingWeight: 0, matureWeight: 0, purchaseQty: 0, purchaseDate: '' }
  };

  if (dbData.cattle_inventory) {
    dbData.cattle_inventory.forEach(item => {
      if (transformed.initialInventory[item.category]) {
        transformed.initialInventory[item.category] = {
          qty: item.quantity || 0,
          startingWeight: item.starting_weight || 0,
          matureWeight: item.mature_weight || 0,
          purchaseQty: item.purchase_quantity || 0,
          purchaseDate: item.purchase_date || '',
          percentOfCows: item.percent_of_cows || 0,
          hasCalves: item.has_calves || false
        };
      }
    });
  }

  // Transform breeding data with fallback
  transformed.breeding = {
    breedingDate: '6/1',
    gestationPeriod: 283,
    liveCalvingFirstCalf: 86.5,
    calvingDate: '',
    liveCalvingSecondCalf: 80,
    weaningRate: '',
    liveCalvingOlderCows: 96.0,
    poundsWeanedPerExposedFemale: '',
    newbornWeight: 75,
    percentFemale: 51.5,
    calfDeathsCalvingWeaning: 4,
    otherDeathLoss: 3.5,
    timeToWeaning: 7
  };

  if (dbData.cattle_breeding && dbData.cattle_breeding[0]) {
    const breeding = dbData.cattle_breeding[0];
    transformed.breeding = {
      breedingDate: breeding.breeding_date || '6/1',
      gestationPeriod: breeding.gestation_period || 283,
      liveCalvingFirstCalf: breeding.live_calving_first_calf || 86.5,
      calvingDate: breeding.calving_date || '',
      liveCalvingSecondCalf: breeding.live_calving_second_calf || 80,
      weaningRate: breeding.weaning_rate || '',
      liveCalvingOlderCows: breeding.live_calving_older_cows || 96.0,
      poundsWeanedPerExposedFemale: breeding.pounds_weaned_per_exposed_female || '',
      newbornWeight: breeding.newborn_weight || 75,
      percentFemale: breeding.percent_female || 51.5,
      calfDeathsCalvingWeaning: breeding.calf_deaths_calving_weaning || 4,
      otherDeathLoss: breeding.other_death_loss || 3.5,
      timeToWeaning: breeding.time_to_weaning || 7
    };
  }

  // Transform dry lot data with fallback
  transformed.dryLot = {
    enabled: true,
    afterGrazingPeriod: 60,
    deathLoss: 7.0
  };

  if (dbData.cattle_dry_lot && dbData.cattle_dry_lot[0]) {
    const dryLot = dbData.cattle_dry_lot[0];
    transformed.dryLot = {
      enabled: dryLot.enabled !== undefined ? dryLot.enabled : true,
      afterGrazingPeriod: dryLot.after_grazing_period || 60,
      deathLoss: dryLot.death_loss || 7.0
    };
  }

  // Transform weaning weight data with fallback
  transformed.weaningWeight = {
    steerCalves: { avgWeight: 600, avgDailyGain: '' },
    heiferCalves: { avgWeight: 500, avgDailyGain: '' }
  };

  if (dbData.cattle_weaning_weight) {
    dbData.cattle_weaning_weight.forEach(item => {
      if (transformed.weaningWeight[item.category]) {
        transformed.weaningWeight[item.category] = {
          avgWeight: item.avg_weight || 0,
          avgDailyGain: item.avg_daily_gain || ''
        };
      }
    });
  }

  // Transform cull/sale data with fallback
  transformed.cullSale = {
    cullCowsWithoutPregnancy: true,
    cullDate: '10/14',
    cows: { percentPerYear: 0, date: '7/1', yearsOfAge: 10 },
    matureBulls: { date: '7/1', yearsOfAge: 7 },
    calves: { date: '10/15' }
  };

  if (dbData.cattle_cull_sale && dbData.cattle_cull_sale[0]) {
    const cullSale = dbData.cattle_cull_sale[0];
    transformed.cullSale = {
      cullCowsWithoutPregnancy: cullSale.cull_cows_without_pregnancy !== undefined ? cullSale.cull_cows_without_pregnancy : true,
      cullDate: cullSale.cull_date || '10/14',
      cows: {
        percentPerYear: cullSale.cows_percent_per_year || 0,
        date: cullSale.cows_date || '7/1',
        yearsOfAge: cullSale.cows_years_of_age || 10
      },
      matureBulls: {
        date: cullSale.mature_bulls_date || '7/1',
        yearsOfAge: cullSale.mature_bulls_years_of_age || 7
      },
      calves: {
        date: cullSale.calves_date || '10/15'
      }
    };
  }

  return transformed;
};

// Validation functions
export const validateCattleGroup = (formData) => {
  const errors = {};

  // Basic validation
  if (!formData.name || formData.name.trim() === '') {
    errors.name = 'Cattle group name is required';
  }

  if (formData.heiferRetention < 0 || formData.heiferRetention > 100) {
    errors.heiferRetention = 'Heifer retention must be between 0 and 100';
  }

  // Breeding validation
  if (formData.breeding) {
    if (formData.breeding.gestationPeriod <= 0) {
      errors.gestationPeriod = 'Gestation period must be greater than 0';
    }
    if (formData.breeding.liveCalvingFirstCalf < 0 || formData.breeding.liveCalvingFirstCalf > 100) {
      errors.liveCalvingFirstCalf = 'Live calving percentage must be between 0 and 100';
    }
  }

  return errors;
};

// Default form data
export const getDefaultFormData = () => ({
  name: '',
  ownership: 'Cow-Calf',
  initialInventory: {
    cows: { qty: 0, startingWeight: 0, matureWeight: 0, purchaseQty: 0, purchaseDate: '' },
    youngCows: { qty: 0, startingWeight: 0, matureWeight: 0, purchaseQty: 0, purchaseDate: '' },
    bredHeifers: { qty: 0, startingWeight: 0, matureWeight: 0, purchaseQty: 0, purchaseDate: '' },
    replacementHeifers: { qty: 0, startingWeight: 0, matureWeight: 0, purchaseQty: 0, purchaseDate: '', percentOfCows: 0 },
    calves: { qty: 0, startingWeight: 0, matureWeight: 0, purchaseQty: 0, purchaseDate: '', hasCalves: true },
    heiferCalves: { qty: 0, startingWeight: 0, matureWeight: 0, purchaseQty: 0, purchaseDate: '' },
    steerCalves: { qty: 0, startingWeight: 0, matureWeight: 0, purchaseQty: 0, purchaseDate: '' },
    yearlingBulls: { qty: 0, startingWeight: 0, matureWeight: 0, purchaseQty: 0, purchaseDate: '' },
    bulls: { qty: 0, startingWeight: 0, matureWeight: 0, purchaseQty: 0, purchaseDate: '' }
  },
  heiferRetention: 20,
  breeding: {
    breedingDate: '6/1',
    gestationPeriod: 283,
    liveCalvingFirstCalf: 86.5,
    calvingDate: '',
    liveCalvingSecondCalf: 80,
    weaningRate: '',
    liveCalvingOlderCows: 96.0,
    poundsWeanedPerExposedFemale: '',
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
    steerCalves: { avgWeight: 600, avgDailyGain: '' },
    heiferCalves: { avgWeight: 500, avgDailyGain: '' }
  },
  cullSale: {
    cullCowsWithoutPregnancy: true,
    cullDate: '10/14',
    cows: { percentPerYear: 0, date: '7/1', yearsOfAge: 10 },
    matureBulls: { date: '7/1', yearsOfAge: 7 },
    calves: { date: '10/15' }
  }
});
