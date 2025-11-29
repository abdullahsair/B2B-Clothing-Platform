import React from 'react';
import { CategoryCard } from './CategoryCard';

export const FiltersSidebar = ({
  categories = [],
  selectedCategory,
  priceRange,
  minRating,
  onCategorySelect,
  onPriceChange,
  onRatingChange,
  onClearFilters
}) => {
  const handlePriceInputChange = (e, isMin) => {
    const value = parseInt(e.target.value) || 0;
    if (isMin) {
      onPriceChange(value, priceRange[1]);
    } else {
      onPriceChange(priceRange[0], value);
    }
  };

  return (
    <aside className="filters-sidebar">
      <h2>Categories</h2>
      <div className="categories-list">
        {categories.map(category => (
          <CategoryCard
            key={category.id}
            category={category}
            isSelected={selectedCategory === category.id}
            onSelect={onCategorySelect}
          />
        ))}
      </div>

      <h2>Price Range</h2>
      <div className="price-range">
        <div className="price-inputs">
          <div className="form-group">
            <label htmlFor="minPrice">Min</label>
            <input
              type="number"
              id="minPrice"
              min="0"
              value={priceRange[0]}
              onChange={(e) => handlePriceInputChange(e, true)}
            />
          </div>
          <span className="price-separator">-</span>
          <div className="form-group">
            <label htmlFor="maxPrice">Max</label>
            <input
              type="number"
              id="maxPrice"
              min={priceRange[0]}
              value={priceRange[1]}
              onChange={(e) => handlePriceInputChange(e, false)}
            />
          </div>
        </div>
        <input
          type="range"
          className="price-slider"
          min="0"
          max="1000"
          step="10"
          value={priceRange[1]}
          onChange={(e) => onPriceChange(priceRange[0], parseInt(e.target.value))}
        />
      </div>

      <h2>Rating</h2>
      <div className="rating-filter">
        {[4.5, 4, 3, 2, 1].map((rating) => (
          <div key={rating} className="form-check">
            <input
              type="radio"
              id={`rating-${rating}`}
              name="rating"
              checked={minRating === rating}
              onChange={() => onRatingChange(rating)}
              className="visually-hidden"
            />
            <label htmlFor={`rating-${rating}`} className="rating-option">
              <span className="rating-stars">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={i < Math.floor(rating) ? 'filled' : ''}>★</span>
                ))}
                {rating % 1 !== 0 && <span className="half-filled">★</span>}
              </span>
              <span className="rating-text">{rating}+</span>
            </label>
          </div>
        ))}
      </div>

      <button 
        className="btn btn-ghost mt-16" 
        onClick={onClearFilters}
      >
        Clear filters
      </button>
    </aside>
  );
};
