import React from 'react';
import { useNavigate } from 'react-router-dom';

export const ProductCard = ({ product, onToggleFavorite }) => {
  const { id, name, price, rating, image, isFavorite } = product;
  const navigate = useNavigate();

  const handleCardClick = (e) => {
    // Prevent navigation if the click was on the favorite button
    if (e.target.closest('.btn-favorite')) {
      return;
    }
    navigate(`/product/${id}`, { state: product });
  };
  
  return (
    <article className="card product-card" onClick={handleCardClick} style={{ cursor: 'pointer' }}>
      <div className="card-media">
        <img src={image} alt={name} className="card-img" />
        <button 
          className={`btn-favorite ${isFavorite ? 'active' : ''}`}
          onClick={() => onToggleFavorite(id)}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path 
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              fill={isFavorite ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
      <div className="card-content">
        <h3 className="card-title">{name}</h3>
        <div className="card-meta">
          <span className="price">${price.toFixed(2)}</span>
          <div className="rating">
            <span className="rating-stars">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={i < Math.floor(rating) ? 'filled' : ''}>★</span>
              ))}
            </span>
            <span className="rating-value">{rating}</span>
          </div>
        </div>
        <button className="btn btn-primary btn-block">Add to Cart</button>
      </div>
    </article>
  );
};
