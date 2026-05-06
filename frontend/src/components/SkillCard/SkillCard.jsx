import React from 'react';
import { motion } from 'framer-motion';
import './SkillCard.css';

const SkillCard = ({ skill }) => {
  return (
    <motion.div 
      className="skill-card glass-card"
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <div className="skill-header">
        <div className="skill-icon">{skill.icon || "💻"}</div>
        <h4 className="skill-name">{skill.name}</h4>
      </div>
      
      <div className="skill-progress-container">
        <div className="skill-progress-bar">
          <motion.div 
            className="skill-progress" 
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.percentage}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
          ></motion.div>
        </div>
        <span className="skill-percentage">{skill.percentage}%</span>
      </div>
    </motion.div>
  );
};

export default SkillCard;
