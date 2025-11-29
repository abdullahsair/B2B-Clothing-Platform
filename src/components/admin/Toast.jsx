import React, { useEffect } from 'react';
import './Toast.css';

export const Toast = ({ show, message, onClose }) => {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  if (!show) return null;

  return (
    <div 
      className="toast show" 
      role="alert" 
      aria-live="assertive" 
      aria-atomic="true"
    >
      <div className="toast-message">{message}</div>
    </div>
  );
};

export default Toast;
