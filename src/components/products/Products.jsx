import React, { useState, useEffect, useMemo } from 'react';
import './Products.css';
import { CategoryCard } from './CategoryCard';
import { ProductCard } from './ProductCard';
import { FiltersSidebar } from './FiltersSidebar';
import { PaginationControls } from './PaginationControls';
import { AppliedChips } from './AppliedChips';

// Mock data for products
const mockProducts = [
  {
    id: '1',
    name: 'Premium Leather Jacket',
    price: 299.99,
    originalPrice: 399.99,
    rating: 4.5,
    reviewCount: 128,
    image: 'https://images.unsplash.com/photo-1556906781-2a6f971f9502?q=80&w=1000&auto=format&fit=crop',
    isFavorite: false,
    category: 'leather'
  },
  {
    id: '2',
    name: 'Textile Motorcycle Pants',
    price: 199.99,
    originalPrice: 249.99,
    rating: 4.2,
    reviewCount: 86,
    image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=1000&auto=format&fit=crop',
    isFavorite: true,
    category: 'textile'
  },
  {
    id: '3',
    name: 'Sport Riding Gloves',
    price: 89.99,
    rating: 4.7,
    reviewCount: 214,
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1000&auto=format&fit=crop',
    isFavorite: false,
    category: 'gloves'
  },
  // Add more products as needed
];

const Products = ({ onLogout }) => {
  // State for products and categories
  const [products, setProducts] = useState(mockProducts);
  const [categories] = useState([
    { id: 'all', name: 'All Products', count: 120 },
    { id: 'leather', name: 'Motorbike Leather Gear', count: 15 },
    { id: 'textile', name: 'Textile Gear', count: 12 },
    { id: 'street', name: 'Street & Casual Wear', count: 18 },
    { id: 'shoes', name: 'Riding Shoes', count: 10 },
    { id: 'gloves', name: 'Gloves Range', count: 8 },
    { id: 'mx', name: 'MX Motocross', count: 12 },
    { id: 'hunting', name: 'Hunting Wear', count: 9 }
  ]);
  
  const [isLoading, setIsLoading] = useState(true);
  
  // Filter and sort state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [minRating, setMinRating] = useState(0);
  const [sortOption, setSortOption] = useState('relevance');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // Toggle favorite status
  const toggleFavorite = (productId) => {
    setProducts(products.map(product => 
      product.id === productId 
        ? { ...product, isFavorite: !product.isFavorite } 
        : product
    ));
  };

  // Handle add to cart
  const handleAddToCart = (e, product) => {
    e.stopPropagation(); // Prevent navigation
    console.log('Adding to cart:', product);
    // Add your cart logic here
  };

  // Handle add to wishlist
  const handleAddToWishlist = (e, product) => {
    e.stopPropagation(); // Prevent navigation
    toggleFavorite(product.id);
    console.log('Toggled favorite for:', product);
  };

// Mock data for demonstration
const categoryImages = [
  'https://images.unsplash.com/photo-1556906781-2a6f971f9502?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1516826957135-700dedea698c?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1512436991652-95b2c1d8545f?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1551028719-00167d1e5f7a?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1602810319428-019690571b5b?q=80&w=1000&auto=format&fit=crop'
];

const productImages = [
  'https://images.unsplash.com/photo-1551024601-bec78aea704c?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1592878904949-b3e413f4f88a?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1591047140553-2c8d4a0825f1?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1560769629-975ea94ef56e?q=80&w=1000&auto=format&fit=crop'
];

  
  // Mock data loading
  useEffect(() => {
    let isMounted = true;
    
    const loadProducts = async () => {
      try {
        // Only set loading if we don't have any products yet
        if (products.length === 0) {
          setIsLoading(true);
        }
        
        // Simulate API call with a delay
        await new Promise(resolve => setTimeout(resolve, 1500)); // Increased delay to ensure loading state is visible
        
        if (!isMounted) return;
        
        console.log('Loading products...'); // Debug log
        
        // Generate mock products
        const mockProducts = Array(24).fill().map((_, i) => {
          const categoryIndex = Math.floor(Math.random() * (categories.length - 1)) + 1;
          const category = categories[categoryIndex];
          const price = Math.floor(Math.random() * 900) + 100;
          const rating = (Math.random() * 2 + 3).toFixed(1);
          const imgIndex = i % productImages.length;
          
          return {
            id: i + 1,
            name: `${category.name.split(' ')[0]} Product ${i + 1}`,
            category: category.id,
            categoryName: category.name,
            price: price,
            originalPrice: Math.round(price * 1.2),
            rating: parseFloat(rating),
            reviewCount: Math.floor(Math.random() * 100) + 5,
            image: productImages[imgIndex],
            isFavorite: false,
            isNew: i % 5 === 0,
            discount: i % 4 === 0 ? Math.floor(Math.random() * 30) + 10 : 0
          };
        });
        
        setProducts(mockProducts);
        console.log('Products loaded successfully'); // Debug log
      } catch (error) {
        console.error('Error loading products:', error);
        // You might want to set an error state here to show to the user
      } finally {
        if (isMounted) {
          setIsLoading(false);
          console.log('Loading state set to false'); // Debug log
        }
      }
    };

    loadProducts();
    
    return () => {
      isMounted = false;
    };
  }, [categories]);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }

      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }

      if (product.price < priceRange[0] || product.price > priceRange[1]) {
        return false;
      }

      if (product.rating < minRating) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      switch (sortOption) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'newest':
          return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
        default:
          return 0;
      }
    });
  }, [products, searchQuery, selectedCategory, priceRange, minRating, sortOption]);

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId);
    setCurrentPage(1);
  };

  const handlePriceChange = (min, max) => {
    // If first argument is an array, use it as [min, max]
    if (Array.isArray(min)) {
      setPriceRange(min);
    } 
    // If first argument is an object with min/max properties
    else if (min && typeof min === 'object' && 'min' in min) {
      setPriceRange([min.min || 0, min.max || 1000]);
    }
    // If called with two separate parameters
    else if (typeof min === 'number' && typeof max === 'number') {
      setPriceRange([min, max]);
    }
    setCurrentPage(1);
  };

  const handleRatingChange = (rating) => {
    setMinRating(rating);
    setCurrentPage(1);
  };

  const handleSortChange = (e) => {
    setSortOption(e.target.value);
  };

  const handleClearAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setPriceRange([0, 1000]);
    setMinRating(0);
    setCurrentPage(1);
  };

  const handleRemoveCategory = () => {
    setSelectedCategory('all');
    setCurrentPage(1);
  };

  const handleRemovePriceFilter = () => {
    setPriceRange([0, 1000]);
    setCurrentPage(1);
  };

  const handleRemoveRatingFilter = () => {
    setMinRating(0);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const appliedFilters = [
    searchQuery && { label: `Search: ${searchQuery}`, onRemove: () => setSearchQuery('') },
    selectedCategory !== 'all' && { 
      label: `Category: ${categories.find(c => c.id === selectedCategory)?.name || selectedCategory}`, 
      onRemove: () => setSelectedCategory('all') 
    },
    (priceRange[0] > 0 || priceRange[1] < 1000) && { 
      label: `Price: $${priceRange[0]} - $${priceRange[1]}`, 
      onRemove: () => setPriceRange([0, 1000]) 
    },
    minRating > 0 && { 
      label: `Rating: ${minRating}+`, 
      onRemove: () => setMinRating(0) 
    }
  ].filter(Boolean);

  // Show loading state - only show if we're actually loading, not just when products array is empty
  if (isLoading) {
    return (
      <div className="products-page">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading products...</p>
        </div>
      </div>
    );
  }

  // If no products but not loading, show empty state
  if (products.length === 0) {
    return (
      <div className="products-page">
        <div className="empty-state">
          <p>No products available at the moment.</p>
          <button 
            className="btn btn-primary"
            onClick={() => window.location.reload()}
          >
            Refresh Page
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="products-page">
      <main id="main" tabIndex="-1" className="container section">
        <nav className="breadcrumbs" aria-label="Breadcrumbs">
          <a href="#" onClick={(e) => { e.preventDefault(); }}>Home</a>
          <span>/</span>
          <span>Products</span>
        </nav>

        <h1>Catalog</h1>

        {/* Categories Section */}
        <section className="section">
          <div className="section-head">
            <h2>Shop by Category</h2>
            <a href="#" className="btn-text" onClick={(e) => e.preventDefault()}>
              View all
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>
          
          <div className="categories-grid">
            {categories.map((category, index) => (
              <CategoryCard
                key={category.id}
                category={category}
                isActive={selectedCategory === category.id}
                onClick={() => handleCategorySelect(category.id)}
                image={categoryImages[index % categoryImages.length]}
              />
            ))}
          </div>
        </section>

        {/* Products Section */}
        <section className="section">
          <div className="products-layout">
            <FiltersSidebar
              priceRange={priceRange}
              onPriceChange={handlePriceChange}
              minRating={minRating}
              onRatingChange={handleRatingChange}
            />
            
            <div className="products-content">
              <div className="products-toolbar">
                <div className="search-box">
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8"/>
                    <path d="M21 21l-4.35-4.35"/>
                  </svg>
                </div>
                
                <div className="sort-options">
                  <label htmlFor="sort">Sort by:</label>
                  <select
                    id="sort"
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                  >
                    <option value="relevance">Relevance</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                    <option value="newest">Newest</option>
                  </select>
                </div>
              </div>

              <AppliedChips
                selectedCategory={selectedCategory}
                priceRange={priceRange}
                minRating={minRating}
                categories={categories}
                onClearAll={handleClearAllFilters}
                onRemoveCategory={handleRemoveCategory}
                onRemovePrice={handleRemovePriceFilter}
                onRemoveRating={handleRemoveRatingFilter}
              />

              {filteredProducts.length === 0 ? (
                <div className="no-results">
                  <h3>No products found</h3>
                  <p>Try adjusting your search or filter criteria</p>
                  <button 
                    className="btn btn-outline"
                    onClick={handleClearAllFilters}
                  >
                    Clear all filters
                  </button>
                </div>
              ) : (
                <>
                  <div className="products-grid">
                    {filteredProducts
                      .slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
                      .map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          onAddToCart={handleAddToCart}
                          onAddToWishlist={handleAddToWishlist}
                        />
                      ))}
                  </div>

                  {filteredProducts.length > itemsPerPage && (
                    <PaginationControls
                      currentPage={currentPage}
                      totalPages={Math.ceil(filteredProducts.length / itemsPerPage)}
                      onPageChange={handlePageChange}
                    />
                  )}
                </>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Products;
