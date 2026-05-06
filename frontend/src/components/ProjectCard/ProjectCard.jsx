import React from 'react';
import { motion } from 'framer-motion';
import './ProjectCard.css';

const ProjectCard = ({ project }) => {
  return (
    <motion.div 
      className="project-card glass-card"
      whileHover={{ y: -10, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <div className="project-image-box">
        <img src={project.image || "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80"} alt={project.title} className="project-image" />
        <div className="project-category">{project.category}</div>
      </div>
      
      <div className="project-content">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>
        
        <div className="project-tech">
          {project.technologies?.map((tech, index) => (
            <span key={index} className="tech-badge">{tech}</span>
          ))}
        </div>
        
        <div className="project-links">
          {project.githubLink && (
            <a href={project.githubLink} target="_blank" rel="noreferrer" className="btn-link">GitHub</a>
          )}
          {project.liveLink && (
            <a href={project.liveLink} target="_blank" rel="noreferrer" className="btn-link btn-primary">Live Demo</a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
