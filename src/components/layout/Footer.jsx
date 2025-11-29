import React from 'react';

const Footer = () => {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container footer-bar">
        <small>© {new Date().getFullYear()} SAIRIFY ENTERPRISES</small>
        <a 
          className="btn btn-whatsapp" 
          href="https://wa.me/1234567890" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          WhatsApp
        </a>
      </div>
      <div id="toast" className="toast" role="status" aria-live="polite" aria-atomic="true"></div>
    </footer>
  );
};

export default Footer;
