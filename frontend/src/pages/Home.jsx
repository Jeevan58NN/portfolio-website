import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <section className="home-section">
      <div className="home-particles"></div>
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      <div className="container home-container">
        <div className="home-content">
          <motion.h2
            className="home-greeting"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Hello, I am
          </motion.h2>

          <motion.h1
            className="home-name gradient-text"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Jeevan
          </motion.h1>

          <motion.div
            className="home-role"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className="typing-text">Full Stack AI/ML Engineer</span>
            <span className="type-indicator"></span>
          </motion.div>

          <motion.p
            className="home-desc"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            I build modern, scalable web applications powered by Artificial Intelligence.
            Transforming complex problems into elegant, production-ready solutions.
          </motion.p>

          <motion.div
            className="home-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Link to="/projects" className="btn btn-primary">View Projects</Link>
            <Link to="/contact" className="btn btn-outline">Contact Me</Link>
          </motion.div>

          <motion.div
            className="home-stats responsive-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <div className="stat-card glass-card">
              <h3>20+</h3>
              <p>Projects</p>
            </div>
            <div className="stat-card glass-card">
              <h3>15+</h3>
              <p>Technologies</p>
            </div>
            <div className="stat-card glass-card">
              <h3>5</h3>
              <p>Hackathons</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="home-image-wrapper"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="profile-image-container">
            <img src="C:/Users/Jeevan N N/Desktop/Acd/portfolio/frontend/src/assets/1.jpeg" alt="Profile" className="profile-image" />
            <div className="profile-glow"></div>
          </div>
        </motion.div>
      </div>

      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
      </div>
    </section>
  );
};

export default Home;
