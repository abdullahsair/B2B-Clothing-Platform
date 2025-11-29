import React, { useState } from 'react';

// Import original CSS files
import '../../../../css/tokens.css';
import '../../../../css/base.css';
import '../../../../css/components.css';
import '../../../../css/themes.css';

const Signup = ({ onSwitchView }) => {
  const [role, setRole] = useState('buyer');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: ''
  });
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleRoleClick = (selectedRole) => {
    setRole(selectedRole);
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [id]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setToastMessage(`Account created as ${role}`);
    setShowToast(true);
    
    // In a real app, you would submit the form data to your backend
    const formData = {
      firstName,
      lastName,
      email,
      password,
      role
    };
    
    console.log('Form submitted:', formData);
    
    setTimeout(() => {
      setShowToast(false);
      // After successful signup, log the user in with the selected role
      if (onLogin) {
        onLogin(role);
      }
    }, 1000);
  };

  return (
    <main id="main" className="section" tabIndex="-1">
      <div className="container" style={{ maxWidth: '560px' }}>
        <div className="brand">
          <span className="brand-mark">SE</span>
          <span className="brand-text">SAIRIFY ENTERPRISES</span>
        </div>
        <h1 className="mt-16">Create account</h1>
        
        <div className="chips" style={{ display: 'flex', gap: '8px', margin: '12px 0' }}>
          <button 
            type="button"
            className={`chip ${role === 'buyer' ? 'is-active' : ''}`} 
            onClick={() => handleRoleClick('buyer')}
          >
            Buyer
          </button>
          <button 
            type="button"
            className={`chip ${role === 'vendor' ? 'is-active' : ''}`}
            onClick={() => handleRoleClick('vendor')}
          >
            Vendor
          </button>
          <button 
            type="button"
            className={`chip ${role === 'admin' ? 'is-active' : ''}`}
            onClick={() => handleRoleClick('admin')}
          >
            Admin
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="mt-8" noValidate>
          <div className="grid grid-2">
            <div className="field">
              <label htmlFor="firstName">First name</label>
              <input 
                id="firstName" 
                className="input" 
                required
                value={formData.firstName}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label htmlFor="lastName">Last name</label>
              <input 
                id="lastName" 
                className="input" 
                required
                value={formData.lastName}
                onChange={handleChange}
              />
            </div>
          </div>
          
          <div className="field mt-16">
            <label htmlFor="email">Email</label>
            <input 
              id="email" 
              type="email" 
              className="input" 
              required
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          
          <div className="field mt-16">
            <label htmlFor="password">Password</label>
            <input 
              id="password" 
              type="password" 
              className="input" 
              required
              value={formData.password}
              onChange={handleChange}
            />
          </div>
          
          <button className="btn btn-primary mt-16" type="submit">
            Create account
          </button>
          <p className="hint mt-8">Backend: POST /api/auth/signup</p>
        </form>
        
        <div className="mt-16" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-secondary">
            Sign up with Google
          </button>
          <button type="button" className="btn btn-secondary">
            Sign up with Facebook
          </button>
        </div>
        
        <p className="mt-16">
          Have an account? <a href="#" onClick={(e) => { e.preventDefault(); onSwitchView(); }}>Sign in</a>
        </p>
      </div>

      <div 
        className={`toast ${showToast ? 'show' : ''}`} 
        role="status" 
        aria-live="polite" 
        aria-atomic="true"
      >
        {toastMessage}
      </div>
    </main>
  );
};

export default Signup;
