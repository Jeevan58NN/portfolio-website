import React from 'react';
import { motion } from 'framer-motion';
import './Resume.css';

const Resume = () => {
  return (
    <section className="resume-section section">
      <div className="container">
        <motion.div 
          className="resume-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="section-title gradient-text">My Resume</h2>
          <a href="/VIKRAM_PRASAD_M__RESUME.pdf" download className="btn btn-primary download-btn">
            Download PDF
          </a>
        </motion.div>

        <div className="resume-content glass-card">
          <div className="resume-section-inner">
            <h3 className="resume-title">Experience</h3>
            <div className="resume-item">
              <h4>Machine Learning Intern</h4>
              <p className="resume-meta">Tech Innovations Inc | Summer 2025</p>
              <ul>
                <li>Developed predictive models for customer churn.</li>
                <li>Improved model accuracy by 15% using ensemble methods.</li>
                <li>Deployed models via FastAPI.</li>
              </ul>
            </div>
          </div>

          <div className="resume-section-inner">
            <h3 className="resume-title">Education</h3>
            <div className="resume-item">
              <h4>B.Tech Computer Science (AI & ML)</h4>
              <p className="resume-meta">Coimbatore Institute of Technology | 2024 - Present</p>
              <p>Relevant Coursework: Data Structures, Machine Learning, Deep Learning, Web Development, Databases.</p>
            </div>
          </div>

          <div className="resume-section-inner">
            <h3 className="resume-title">Certifications</h3>
            <div className="resume-item">
              <h4>AWS Certified Developer Associate</h4>
              <p className="resume-meta">Amazon Web Services | 2024</p>
            </div>
            <div className="resume-item">
              <h4>Deep Learning Specialization</h4>
              <p className="resume-meta">Coursera | 2023</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
