import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ isAuthenticated, userRole, onLogout }) => {
  const location = useLocation();

  const handleLogoutClick = (e) => {
    e.preventDefault();
    if (onLogout) {
      onLogout();
    }
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  const closeMobileMenu = () => {
    const menu = document.getElementById('nav-menu');
    if (menu) {
      menu.setAttribute('aria-expanded', 'false');
    }
  };

  return (
    <header className="site-header" role="banner">
      <nav className="navbar" aria-label="Primary navigation">
        <div className="container">
          <Link 
            to="/" 
            className="brand"
            onClick={closeMobileMenu}
          >
            <span className="brand-mark">SE</span>
            <span className="brand-text">SAIRIFY ENTERPRISES</span>
          </Link>
          
          <button 
            className="nav-toggle" 
            aria-expanded="false" 
            aria-controls="nav-menu" 
            aria-label="Open menu"
            onClick={() => {
              const menu = document.getElementById('nav-menu');
              if (menu) {
                const isExpanded = menu.getAttribute('aria-expanded') === 'true';
                menu.setAttribute('aria-expanded', !isExpanded);
              }
            }}
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
          
          <div id="nav-menu" className="nav-menu" role="menu" aria-expanded="false">
            <ul className="nav-list">
              <li>
                <Link 
                  to="/products" 
                  className={isActive('/products')} 
                  onClick={closeMobileMenu}
                >
                  Products
                </Link>
              </li>
              <li>
                <Link 
                  to="/about" 
                  className={isActive('/about')} 
                  onClick={closeMobileMenu}
                >
                  About
                </Link>
              </li>
              <li>
                <a 
                  href="#" 
                  className={isActive('/contact')} 
                  onClick={(e) => {
                    e.preventDefault();
                    closeMobileMenu();
                  }}
                >
                  Contact
                </a>
              </li>
              <li>
                <Link 
                  to="/blog" 
                  className={isActive('/blog')} 
                  onClick={closeMobileMenu}
                >
                  Blog
                </Link>
              </li>
              {userRole === 'admin' && (
                <li>
                  <Link 
                    to="/admin" 
                    className={isActive('/admin')} 
                    onClick={closeMobileMenu}
                  >
                    Admin
                  </Link>
                </li>
              )}
            </ul>
            <div className="nav-cta">
              {isAuthenticated ? (
                <>
                  {userRole === 'admin' && (
                    <Link 
                      to="/admin" 
                      className="btn btn-secondary"
                      onClick={closeMobileMenu}
                    >
                      Admin Dashboard
                    </Link>
                  )}
                  <button 
                    className="btn btn-secondary" 
                    onClick={(e) => {
                      handleLogoutClick(e);
                      closeMobileMenu();
                    }}
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <Link 
                  to="/signin" 
                  className="btn btn-secondary"
                  onClick={closeMobileMenu}
                >
                  Sign In
                </Link>
              )}
              <Link 
                to="/cart" 
                className="btn btn-primary"
                onClick={closeMobileMenu}
              >
                Cart
              </Link>
              <button id="themeSwitch" className="icon-btn" aria-label="Switch theme">🌓</button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
