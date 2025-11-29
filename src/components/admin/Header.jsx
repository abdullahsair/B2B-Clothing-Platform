import React, { useState } from 'react';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="site-header">
      <nav className="navbar">
        <div className="container">
          <a href="#" className="brand">
            <span className="brand-mark">SE</span>
            <span className="brand-text">SAIRIFY ENTERPRISES</span>
          </a>
          <button 
            className="nav-toggle" 
            aria-expanded={isMenuOpen} 
            aria-controls="nav-menu" 
            aria-label="Open menu"
            onClick={toggleMenu}
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
          <div 
            id="nav-menu" 
            className={`nav-menu ${isMenuOpen ? 'show' : ''}`}
          >
            <ul className="nav-list">
              <li><a href="#">Dashboard</a></li>
              <li><a href="#">Products</a></li>
              <li><a href="#">Orders</a></li>
              <li><a href="#">Vendors</a></li>
            </ul>
            <div className="nav-cta">
              <button id="themeSwitch" className="icon-btn" aria-label="Switch theme">
                🌓
              </button>
              <button className="btn btn-secondary">Logout</button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
