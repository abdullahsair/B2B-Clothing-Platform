import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import Signin from './components/auth/Signin';
import Signup from './components/auth/Signup';
import AdminDashboard from './components/admin/AdminDashboard';
import Products from './components/products/Products';
import ProductDetail from './components/products/ProductDetail';
import About from './components/about/About';
import Blog from './components/blog/Blog';
import BlogArticle from './components/blog/BlogArticle';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import './App.css';

// Protected Route Component
const ProtectedRoute = ({ children, isAuthenticated, requiredRole }) => {
  const location = useLocation();
  
  if (!isAuthenticated) {
    return <Navigate to="/signin" state={{ from: location }} replace />;
  }
  
  if (requiredRole && userRole !== requiredRole) {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState('');
  const navigate = useNavigate();

  // Initialize auth state from localStorage
  useEffect(() => {
    const checkAuth = () => {
      try {
        const savedAuth = localStorage.getItem('isAuthenticated') === 'true';
        const savedRole = localStorage.getItem('userRole') || '';
        
        if (savedAuth && savedRole) {
          setIsAuthenticated(true);
          setUserRole(savedRole);
          
          // Redirect to products page if user is on signin/signup page
          if (window.location.pathname === '/signin' || window.location.pathname === '/signup') {
            navigate('/products');
          }
        } else {
          resetToSignIn();
        }
      } catch (error) {
        console.error('Error initializing auth state:', error);
        resetToSignIn();
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, [navigate]);

  const resetToSignIn = () => {
    setIsAuthenticated(false);
    setUserRole('');
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userRole');
    navigate('/signin');
  };

  // Handle successful authentication
  const handleAuthSuccess = (role) => {
    setIsAuthenticated(true);
    setUserRole(role);
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('userRole', role);
    navigate('/products');
  };

  const handleLogin = (role) => {
    handleAuthSuccess(role);
    const view = role === 'admin' ? 'admin' : 'products';
    setCurrentView(view);
    localStorage.setItem('userRole', role);
    localStorage.setItem('currentView', view);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole('');
    setCurrentView('signin');
    
    // Clear localStorage on logout
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userRole');
  };

  return (
    <div className="app">
      <Routes>
        {/* Public Routes */}
        <Route 
          path="/signin" 
          element={
            isAuthenticated ? (
              <Navigate to="/products" replace />
            ) : (
              <Signin 
                onLogin={handleAuthSuccess} 
                onNavigateToSignUp={() => navigate('/signup')} 
              />
            )
          } 
        />
        <Route 
          path="/signup" 
          element={
            isAuthenticated ? (
              <Navigate to="/products" replace />
            ) : (
              <Signup 
                onSignUpSuccess={handleAuthSuccess} 
                onNavigateToSignIn={() => navigate('/signin')} 
              />
            )
          } 
        />

        {/* Protected Routes */}
        <Route 
          path="/products" 
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <>
                {isAuthenticated && <Navbar userRole={userRole} onLogout={resetToSignIn} />}
                <main className="main-content">
                  <Products onLogout={resetToSignIn} />
                </main>
                <Footer />
              </>
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/product/:id" 
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <>
                {isAuthenticated && <Navbar userRole={userRole} onLogout={resetToSignIn} />}
                <main className="main-content">
                  <ProductDetail />
                </main>
                <Footer />
              </>
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/about" 
          element={
            <>
              {isAuthenticated && <Navbar userRole={userRole} onLogout={resetToSignIn} />}
              <About />
              <Footer />
            </>
          } 
        />

        <Route 
          path="/blog" 
          element={
            <>
              {isAuthenticated && <Navbar userRole={userRole} onLogout={resetToSignIn} />}
              <Blog />
              <Footer />
            </>
          } 
        />
        
        <Route 
          path="/blog/:id" 
          element={
            <>
              {isAuthenticated && <Navbar userRole={userRole} onLogout={resetToSignIn} />}
              <BlogArticle />
              <Footer />
            </>
          } 
        />

        <Route 
          path="/admin" 
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated} requiredRole="admin">
              <>
                <AdminDashboard onLogout={resetToSignIn} />
              </>
            </ProtectedRoute>
          } 
        />

        {/* Default redirect */}
        <Route 
          path="/" 
          element={
            isAuthenticated ? (
              <Navigate to="/products" replace />
            ) : (
              <Navigate to="/signin" replace />
            )
          } 
        />
      </Routes>
    </div>
  );
}

export default App;
