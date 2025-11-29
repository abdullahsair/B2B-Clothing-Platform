import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';

const ProductDetail = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const product = location.state;
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('M');
  const [mainImage, setMainImage] = useState('');
  const [thumbnails, setThumbnails] = useState([]);

  useEffect(() => {
    if (product) {
      // Set main image and thumbnails
      if (product.images && product.images.length > 0) {
        setMainImage(product.images[0]);
        setThumbnails(product.images);
      } else if (product.image) {
        setMainImage(product.image);
        setThumbnails([product.image]);
      }
    }
  }, [product]);

  const handleAddToCart = () => {
    console.log('Added to cart:', {
      ...product,
      quantity,
      selectedSize,
    });
  };

  if (!product) {
    return (
      <main id="main" className="container section" tabIndex="-1">
        <div className="not-found" style={{ textAlign: 'center', padding: '4rem 1rem' }}>
          <h2>Product not found</h2>
          <p>The product you're looking for is not available.</p>
          <Link to="/products" className="btn btn-primary mt-16">
            Return to Products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main id="main" className="container section" tabIndex="-1">
      <nav className="breadcrumbs" aria-label="Breadcrumbs">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/products">Products</Link>
        <span>/</span>
        <span>{product.name}</span>
      </nav>

      <section id="product" className="grid grid-2" aria-live="polite">
        <div>
          <div className="product-gallery">
            <div className="main" style={{
              aspectRatio: '4/3',
              background: 'rgba(255,255,255,.04)',
              display: 'grid',
              placeItems: 'center',
              borderRadius: '16px',
              overflow: 'hidden'
            }}>
              <img 
                src={mainImage || 'https://via.placeholder.com/800x600'} 
                alt={product.name} 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
            </div>
            <div className="thumbs" style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
              {thumbnails.map((thumb, index) => (
                <button 
                  key={index}
                  onClick={() => setMainImage(thumb)}
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    border: mainImage === thumb ? '2px solid var(--color-primary)' : '1px solid var(--border-color)',
                    padding: 0,
                    background: 'transparent',
                    cursor: 'pointer'
                  }}
                >
                  <img 
                    src={thumb} 
                    alt={`Thumbnail ${index + 1}`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
        
        <div>
          <h1 style={{ marginBottom: '16px' }}>{product.name}</h1>
          
          {product.rating && (
            <div className="rating" style={{ marginBottom: '16px' }}>
              <div className="stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span 
                    key={star} 
                    className={star <= Math.floor(product.rating) ? 'filled' : ''}
                    style={{ color: star <= Math.floor(product.rating) ? '#FFD700' : '#ccc' }}
                  >
                    ★
                  </span>
                ))}
              </div>
              {product.reviewCount && (
                <span className="review-count" style={{ marginLeft: '8px', color: 'var(--text-muted)' }}>
                  ({product.reviewCount} reviews)
                </span>
              )}
            </div>
          )}
          
          <div className="price" style={{ 
            fontSize: '1.5rem', 
            fontWeight: 'bold',
            margin: '16px 0',
            color: 'var(--color-primary)'
          }}>
            ${product.price?.toFixed(2)}
            {product.originalPrice > product.price && (
              <span style={{
                textDecoration: 'line-through',
                color: 'var(--text-muted)',
                fontSize: '1rem',
                marginLeft: '8px'
              }}>
                ${product.originalPrice?.toFixed(2)}
              </span>
            )}
          </div>
          
          <p className="mt-16" style={{ margin: '16px 0' }}>{product.description}</p>

          <div className="grid grid-2 mt-16" style={{ gap: '16px', margin: '16px 0' }}>
            <div className="field">
              <label htmlFor="size" style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '500'
              }}>Size</label>
              <select 
                id="size" 
                className="input"
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  borderRadius: '4px',
                  border: '1px solid var(--border-color)',
                  backgroundColor: 'var(--bg-color)',
                  color: 'var(--text-color)'
                }}
              >
                {['S', 'M', 'L', 'XL'].map(size => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
            </div>
            
            <div className="field">
              <label htmlFor="qty" style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '500'
              }}>Quantity</label>
              <input 
                id="qty" 
                type="number" 
                className="input" 
                min="1" 
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  borderRadius: '4px',
                  border: '1px solid var(--border-color)',
                  backgroundColor: 'var(--bg-color)',
                  color: 'var(--text-color)'
                }}
              />
            </div>
          </div>
          
          <div className="mt-16" style={{ margin: '16px 0' }}>
            <span className="badge" style={{
              display: 'inline-block',
              padding: '4px 8px',
              borderRadius: '4px',
              backgroundColor: product.inStock ? 'var(--color-success-light)' : 'var(--color-error-light)',
              color: product.inStock ? 'var(--color-success-dark)' : 'var(--color-error-dark)'
            }}>
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>

          <div className="mt-16" style={{ display: 'flex', gap: '10px', margin: '16px 0' }}>
            <button 
              className="btn btn-primary"
              onClick={handleAddToCart}
              disabled={!product.inStock}
              style={{
                padding: '12px 24px',
                borderRadius: '4px',
                border: 'none',
                backgroundColor: 'var(--color-primary)',
                color: 'white',
                cursor: 'pointer',
                opacity: product.inStock ? 1 : 0.6
              }}
            >
              Add to cart
            </button>
            <Link 
              to="/quotation" 
              className="btn btn-secondary"
              style={{
                padding: '12px 24px',
                borderRadius: '4px',
                border: '1px solid var(--color-primary)',
                backgroundColor: 'transparent',
                color: 'var(--color-primary)',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              Request a quote
            </Link>
          </div>

          <div className="mt-24" style={{ marginTop: '24px' }}>
            <h3 style={{ marginBottom: '12px' }}>Bulk purchase plans</h3>
            <ul style={{ listStyle: 'disc', paddingLeft: '20px' }}>
              <li>100+ units — 5% off</li>
              <li>500+ units — 10% off</li>
              <li>1000+ units — 15% off</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-48" style={{ marginTop: '48px' }}>
        <h2 style={{ marginBottom: '24px' }}>Product Details</h2>
        <div className="grid grid-2" style={{ gap: '24px' }}>
          <div>
            <h3 style={{ marginBottom: '12px' }}>Description</h3>
            <p>{product.longDescription || product.description}</p>
            {product.features && (
              <ul style={{ listStyle: 'disc', paddingLeft: '20px', marginTop: '12px' }}>
                {product.features.map((feature, index) => (
                  <li key={index} style={{ marginBottom: '8px' }}>{feature}</li>
                ))}
              </ul>
            )}
          </div>
          <div>
            <h3 style={{ marginBottom: '12px' }}>Specifications</h3>
            <table className="specs" style={{ width: '100%', borderCollapse: 'collapse' }}>
              <tbody>
                {product.specifications?.map((spec, index) => (
                  <tr key={index} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '8px 0', fontWeight: '500' }}>{spec.name}</td>
                    <td style={{ padding: '8px 0', textAlign: 'right' }}>{spec.value}</td>
                  </tr>
                )) || (
                  <tr>
                    <td colSpan="2" style={{ padding: '8px 0', color: 'var(--text-muted)' }}>
                      No specifications available
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProductDetail;
