import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaSave, FaTrash, FaTimes } from 'react-icons/fa';
import { useCattleGroups } from '../hooks/useCattleGroups';
import '../styles/CattleGroupDefinition.css';

const CattleGroupDefinition = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { createCattleGroup, updateCattleGroup, getCattleGroup } = useCattleGroups();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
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

  useEffect(() => {
    if (id && id !== 'new') {
      loadCattleGroup();
    }
  }, [id]);

  const loadCattleGroup = async () => {
    try {
      setLoading(true);
      const data = await getCattleGroup(id);
      if (data) {
        // Ensure all required fields are present with fallback values
        const safeData = {
          name: data.name || '',
          ownership: data.ownership || 'Cow-Calf',
          initialInventory: data.initialInventory || {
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
          heiferRetention: data.heiferRetention || 20,
          breeding: data.breeding || {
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
          dryLot: data.dryLot || {
            enabled: true,
            afterGrazingPeriod: 60,
            deathLoss: 7.0
          },
          weaningWeight: data.weaningWeight || {
            steerCalves: { avgWeight: 600, avgDailyGain: '' },
            heiferCalves: { avgWeight: 500, avgDailyGain: '' }
          },
          cullSale: data.cullSale || {
            cullCowsWithoutPregnancy: true,
            cullDate: '10/14',
            cows: { percentPerYear: 0, date: '7/1', yearsOfAge: 10 },
            matureBulls: { date: '7/1', yearsOfAge: 7 },
            calves: { date: '10/15' }
          },
          ...data // Keep any other fields from the original data
        };
        setFormData(safeData);
      }
    } catch (error) {
      console.error('Error loading cattle group:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNestedInputChange = (section, subsection, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [subsection]: {
          ...prev[section][subsection],
          [field]: value
        }
      }
    }));
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      if (id && id !== 'new') {
        await updateCattleGroup(id, formData);
      } else {
        await createCattleGroup(formData);
      }
      navigate('/cattle');
    } catch (error) {
      console.error('Error saving cattle group:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleDiscard = () => {
    if (window.confirm('Are you sure you want to discard changes?')) {
      navigate('/cattle');
    }
  };

  if (loading) {
    return (
      <div className="cattle-definition-container">
        <div className="loading">Loading cattle group...</div>
      </div>
    );
  }

  return (
    <div className="cattle-definition-container">
      <div className="page-header">
        <div className="header-content">
          <h1>Cattle Group Definition</h1>
          <div className="action-buttons">
            <button onClick={handleDiscard} className="discard-button">
              <FaTimes /> Discard
            </button>
            <button onClick={handleSave} className="save-button" disabled={saving}>
              <FaSave /> {saving ? 'Saving...' : 'Save'}
            </button>
          </div>
        </div>
      </div>

      <div className="page-content">
        <form className="cattle-form">
          {/* Cattle Group Details */}
          <div className="form-section">
            <h2>Cattle Group Details</h2>
            <div className="form-row">
              <div className="form-group">
                <label>Cattle Group Name</label>
                <input
                  type="text"
                  value={formData.name || ''}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Enter cattle group name"
                />
              </div>
              <div className="form-group">
                <label>Ownership</label>
                <div className="checkbox-group">
                  <label>
                    <input
                      type="checkbox"
                      checked={formData.ownership === 'Cow-Calf'}
                      onChange={(e) => handleInputChange('ownership', e.target.checked ? 'Cow-Calf' : 'Other')}
                    />
                    Cow-Calf
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Initial Inventory */}
          <div className="form-section">
            <h2>Initial Inventory</h2>
            <div className="inventory-table">
              <table>
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Qty</th>
                    <th>Starting Weight</th>
                    <th>Mature Weight</th>
                    <th>Purchase Qty</th>
                    <th>Purchase Date</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(formData.initialInventory || {}).map(([category, data]) => (
                    <tr key={category}>
                      <td>{category.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</td>
                      <td>
                        <input
                          type="number"
                          value={data?.qty || 0}
                          onChange={(e) => handleNestedInputChange('initialInventory', category, 'qty', parseInt(e.target.value) || 0)}
                          className="short-input"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={data?.startingWeight || 0}
                          onChange={(e) => handleNestedInputChange('initialInventory', category, 'startingWeight', parseInt(e.target.value) || 0)}
                          className="short-input"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={data?.matureWeight || 0}
                          onChange={(e) => handleNestedInputChange('initialInventory', category, 'matureWeight', parseInt(e.target.value) || 0)}
                          className="short-input"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={data?.purchaseQty || 0}
                          onChange={(e) => handleNestedInputChange('initialInventory', category, 'purchaseQty', parseInt(e.target.value) || 0)}
                          className="short-input"
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={data?.purchaseDate || ''}
                          onChange={(e) => handleNestedInputChange('initialInventory', category, 'purchaseDate', e.target.value)}
                          placeholder="MM/DD"
                          className="short-input"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Heifer Retention */}
          <div className="form-section">
            <h2>Heifer Retention</h2>
            <div className="form-row">
              <div className="form-group">
                <label>Heifer Retention (%)</label>
                <input
                  type="number"
                  value={formData.heiferRetention}
                  onChange={(e) => handleInputChange('heiferRetention', parseFloat(e.target.value) || 0)}
                  step="0.1"
                  className="short-input"
                />
              </div>
            </div>
          </div>

          {/* Breeding */}
          <div className="form-section">
            <h2>Breeding</h2>
            <div className="form-grid">
              {Object.entries(formData.breeding).map(([field, value]) => (
                <div key={field} className="form-group">
                  <label>{field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</label>
                  <input
                    type={typeof value === 'number' ? 'number' : 'text'}
                    value={value}
                    onChange={(e) => handleNestedInputChange('breeding', field, typeof value === 'number' ? parseFloat(e.target.value) || 0 : e.target.value)}
                    step={typeof value === 'number' ? '0.1' : undefined}
                    className="short-input"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Dry Lot */}
          <div className="form-section">
            <h2>Dry Lot</h2>
            <div className="form-row">
              <div className="form-group">
                <label>
                  <input
                    type="checkbox"
                    checked={formData.dryLot.enabled}
                    onChange={(e) => handleNestedInputChange('dryLot', 'enabled', e.target.checked)}
                  />
                  Yes
                </label>
              </div>
              <div className="form-group">
                <label>After Grazing Period of (days)</label>
                <input
                  type="number"
                  value={formData.dryLot.afterGrazingPeriod}
                  onChange={(e) => handleNestedInputChange('dryLot', 'afterGrazingPeriod', parseInt(e.target.value) || 0)}
                  className="short-input"
                />
              </div>
              <div className="form-group">
                <label>Death Loss, Dry Lot (%/yr)</label>
                <input
                  type="number"
                  value={formData.dryLot.deathLoss}
                  onChange={(e) => handleNestedInputChange('dryLot', 'deathLoss', parseFloat(e.target.value) || 0)}
                  step="0.1"
                  className="short-input"
                />
              </div>
            </div>
          </div>

          {/* Weaning Weight */}
          <div className="form-section">
            <h2>Weaning Weight</h2>
            <div className="weaning-table">
              <table>
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Avg Weaning Weight</th>
                    <th>Avg Daily Gain</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(formData.weaningWeight).map(([category, data]) => (
                    <tr key={category}>
                      <td>{category.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</td>
                      <td>
                        <input
                          type="number"
                          value={data.avgWeight}
                          onChange={(e) => handleNestedInputChange('weaningWeight', category, 'avgWeight', parseInt(e.target.value) || 0)}
                          className="short-input"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={data.avgDailyGain}
                          onChange={(e) => handleNestedInputChange('weaningWeight', category, 'avgDailyGain', parseFloat(e.target.value) || 0)}
                          step="0.1"
                          className="short-input"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Cull/Sale */}
          <div className="form-section">
            <h2>Cull/Sale</h2>
            <div className="form-row">
              <div className="form-group">
                <label>
                  <input
                    type="checkbox"
                    checked={formData.cullSale.cullCowsWithoutPregnancy}
                    onChange={(e) => handleNestedInputChange('cullSale', 'cullCowsWithoutPregnancy', e.target.checked)}
                  />
                  Cull cows without pregnancy on
                </label>
                <input
                  type="text"
                  value={formData.cullSale.cullDate}
                  onChange={(e) => handleNestedInputChange('cullSale', 'cullDate', e.target.value)}
                  placeholder="Date"
                  className="short-input"
                />
              </div>
            </div>
            
            <div className="cull-table">
              <table>
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>%/yr</th>
                    <th>Date</th>
                    <th>Years of Age</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Cows</td>
                    <td>
                      <input
                        type="number"
                        value={formData.cullSale.cows.percentPerYear}
                        onChange={(e) => handleNestedInputChange('cullSale', 'cows', 'percentPerYear', parseFloat(e.target.value) || 0)}
                        step="0.1"
                        className="short-input"
                      />
                    </td>
                    <td>
                      <input
                        type="text"
                        value={formData.cullSale.cows.date}
                        onChange={(e) => handleNestedInputChange('cullSale', 'cows', 'date', e.target.value)}
                        className="short-input"
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        value={formData.cullSale.cows.yearsOfAge}
                        onChange={(e) => handleNestedInputChange('cullSale', 'cows', 'yearsOfAge', parseInt(e.target.value) || 0)}
                        className="short-input"
                      />
                    </td>
                  </tr>
                  <tr>
                    <td>Mature Bulls</td>
                    <td>-</td>
                    <td>
                      <input
                        type="text"
                        value={formData.cullSale.matureBulls.date}
                        onChange={(e) => handleNestedInputChange('cullSale', 'matureBulls', 'date', e.target.value)}
                        className="short-input"
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        value={formData.cullSale.matureBulls.yearsOfAge}
                        onChange={(e) => handleNestedInputChange('cullSale', 'matureBulls', 'yearsOfAge', parseInt(e.target.value) || 0)}
                        className="short-input"
                      />
                    </td>
                  </tr>
                  <tr>
                    <td>Calves</td>
                    <td>-</td>
                    <td>
                      <input
                        type="text"
                        value={formData.cullSale.calves.date}
                        onChange={(e) => handleNestedInputChange('cullSale', 'calves', 'date', e.target.value)}
                        className="short-input"
                      />
                    </td>
                    <td>-</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CattleGroupDefinition;
