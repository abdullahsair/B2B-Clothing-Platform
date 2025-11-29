import React, { useState } from 'react';

const Signin = ({ onLogin }) => {
  const [role, setRole] = useState('buyer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleRoleClick = (selectedRole) => {
    setRole(selectedRole);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setToastMessage(`Signed in as ${role}`);
    setShowToast(true);
    
    setTimeout(() => {
      setShowToast(false);
      if (onLogin) {
        onLogin(role);
      }
    }, 1000);
  };

  return (
    <main id="main" className="section" tabIndex="-1">
      <div className="container" style={{ maxWidth: '560px' }}>
        <a href="#" className="brand" onClick={(e) => { e.preventDefault(); if (onLogin) onLogin('buyer'); }}>
          <span className="brand-mark">SE</span>
          <span className="brand-text">SAIRIFY ENTERPRISES</span>
        </a>
        <h1 className="mt-16">Sign in</h1>
        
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
          <div className="field">
            <label htmlFor="email">Email</label>
            <input 
              id="email" 
              type="email" 
              className="input" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="field mt-16">
            <label htmlFor="password">Password</label>
            <input 
              id="password" 
              type="password" 
              className="input" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button className="btn btn-primary mt-16" type="submit">
            Sign in
          </button>
          <p className="hint mt-8">Backend: POST /api/auth/signin</p>
        </form>
        
        <div className="mt-16" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-secondary">Continue with Google</button>
          <button type="button" className="btn btn-secondary">Continue with Facebook</button>
        </div>
        
        <p className="mt-16">
          No account? <a href="#" onClick={(e) => { e.preventDefault(); if (onLogin) onLogin('signup'); }}>Create one</a>
        </p>
      </div>

      <div 
        id="toast" 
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

export default Signin;
