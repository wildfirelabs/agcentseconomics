import React from 'react';
import { Link } from 'react-router-dom';
import { FaPlus, FaTrash } from 'react-icons/fa';
import { useCattleGroups } from '../hooks/useCattleGroups';
import '../styles/CattleGroupsList.css';

const CattleGroupsList = () => {
  const { cattleGroups, loading, error, deleteCattleGroup } = useCattleGroups();

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      try {
        await deleteCattleGroup(id);
      } catch (err) {
        console.error('Error deleting cattle group:', err);
      }
    }
  };

  if (loading) {
    return (
      <div className="cattle-groups-container">
        <div className="loading">Loading cattle groups...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="cattle-groups-container">
        <div className="error">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="cattle-groups-container">
      <div className="page-header">
        <div className="header-content">
          <h1>Cattle Groups</h1>
          <Link to="/cattle/new" className="add-button">
            <FaPlus /> Add Commercial Cattle Group
          </Link>
        </div>
      </div>

      <div className="page-content">
        {cattleGroups.length === 0 ? (
          <div className="empty-state">
            <p>No cattle groups defined yet.</p>
            <Link to="/cattle/new" className="add-button">
              <FaPlus /> Create Your First Cattle Group
            </Link>
          </div>
        ) : (
          <div className="cattle-groups-list">
            {cattleGroups.map((group) => (
              <div key={group.id} className="cattle-group-item">
                <div className="group-info">
                  <div className="group-name-row">
                    <Link to={`/cattle/edit/${group.id}`} className="group-name-link">
                      <h3>{group.name}</h3>
                    </Link>
                    <button
                      onClick={() => handleDelete(group.id, group.name)}
                      className="delete-icon-button"
                      title={`Delete ${group.name}`}
                    >
                      <FaTrash />
                    </button>
                  </div>
                  <div className="group-details">
                    <span className="ownership">Ownership: {group.ownership}</span>
                    <span className="created-date">
                      Created: {new Date(group.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CattleGroupsList;
