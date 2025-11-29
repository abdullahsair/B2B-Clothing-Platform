import React from 'react';

export const AppliedChips = ({ filters = [] }) => {
  if (filters.length === 0) {
    return null;
  }

  return (
    <div className="applied-chips">
      {filters.map((filter, index) => (
        <div key={index} className="chip">
          <span className="chip-label">{filter.label}</span>
          <button 
            type="button" 
            className="chip-remove"
            onClick={filter.onRemove}
            aria-label={`Remove ${filter.label} filter`}
          >
            &times;
          </button>
        </div>
      ))}
    </div>
  );
};
