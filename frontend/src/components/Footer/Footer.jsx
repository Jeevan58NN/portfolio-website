import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-content">
          <h3 className="gradient-text">PORTFOLIO</h3>
          <p className="footer-desc">
            Building intelligent applications with modern web technologies and AI/ML capabilities.
          </p>
        </div>
        
        <div className="footer-social">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="social-icon">GH</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-icon">LI</a>
          <a href="https://leetcode.com" target="_blank" rel="noreferrer" className="social-icon">LC</a>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} AI Engineer Portfolio. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
