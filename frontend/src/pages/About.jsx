import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <section className="about-section section">
      <div className="container">
        <motion.h2 
          className="section-title gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          About Me
        </motion.h2>

        <div className="about-content responsive-grid">
          <motion.div 
            className="about-text glass-card"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3>Who Am I?</h3>
            <p>
              I am a passionate Computer Science and AI/ML Engineering student with a strong foundation in full-stack web development and artificial intelligence. 
              I thrive on building scalable applications that solve real-world problems.
            </p>
            <p>
              My journey began with a curiosity for how things work on the internet, which quickly evolved into a deep dive into machine learning models and intelligent system design.
            </p>
            
            <div className="about-goals mt-4">
              <h4>Career Goals</h4>
              <ul>
                <li>🚀 Build production-ready AI tools</li>
                <li>🌍 Contribute to open-source communities</li>
                <li>💡 Innovate in the intersection of Web and AI</li>
              </ul>
            </div>
          </motion.div>

          <motion.div 
            className="about-timeline glass-card"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3>Education & Experience</h3>
            
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-date">2024 - Present</div>
                <h4 className="timeline-title">B.Tech in CS (AI & ML)</h4>
                <p>Coimbatore Institute of Technology</p>
              </div>
              
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-date">Summer 2025</div>
                <h4 className="timeline-title">Machine Learning Intern</h4>
                <p>Tech Innovations Inc - Developed predictive models.</p>
              </div>

              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-date">2023</div>
                <h4 className="timeline-title">Winner - CodeX Hackathon</h4>
                <p>Built a smart healthcare dashboard in 48 hours.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
