import React, { useEffect } from 'react';

export const Footer = () => {
  useEffect(() => {
    // Update the year in the footer
    const yearElement = document.getElementById('year');
    if (yearElement) {
      yearElement.textContent = new Date().getFullYear();
    }
  }, []);

  return (
    <footer className="site-footer">
      <div className="container footer-bar">
        <small>© <span id="year"></span> SAIRIFY ENTERPRISES</small>
        <a 
          className="btn btn-whatsapp" 
          href="https://wa.me/1234567890" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          WhatsApp
        </a>
      </div>
    </footer>
  );
};

export default Footer;
