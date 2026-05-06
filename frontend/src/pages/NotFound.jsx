import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const NotFound = () => {
  return (
    <section className="section" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <h1 style={{ fontSize: '6rem', color: 'var(--primary-cyan)', marginBottom: '1rem' }}>404</h1>
        <h2 style={{ marginBottom: '2rem', color: 'var(--text-light)' }}>Page Not Found</h2>
        <p style={{ color: 'var(--text-dark)', marginBottom: '3rem' }}>The page you are looking for doesn't exist or has been moved.</p>
        <Link to="/" className="btn btn-primary">Back to Home</Link>
      </motion.div>
    </section>
  );
};

export default NotFound;
