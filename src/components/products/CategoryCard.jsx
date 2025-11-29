import React from 'react';

export const CategoryCard = ({ category, isSelected, onSelect }) => {
  const { id, name, count } = category;
  
  return (
    <button
      className={`category-card ${isSelected ? 'active' : ''}`}
      onClick={() => onSelect(id)}
      aria-pressed={isSelected}
    >
      <span className="category-name">{name}</span>
      <span className="category-count">{count}</span>
    </button>
  );
};
