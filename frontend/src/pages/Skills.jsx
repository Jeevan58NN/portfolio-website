import React from 'react';
import { motion } from 'framer-motion';
import SkillCard from '../components/SkillCard/SkillCard';
import './Skills.css';

const Skills = () => {
  const skillsData = [
    { category: 'Frontend', items: [
      { name: 'React.js', percentage: 90, icon: '⚛️' },
      { name: 'HTML/CSS', percentage: 95, icon: '🎨' },
      { name: 'JavaScript', percentage: 85, icon: '💻' }
    ]},
    { category: 'Backend', items: [
      { name: 'FastAPI', percentage: 80, icon: '⚡' },
      { name: 'Node.js', percentage: 75, icon: '🟢' },
      { name: 'Python', percentage: 85, icon: '🐍' }
    ]},
    { category: 'Database & Tools', items: [
      { name: 'MongoDB', percentage: 85, icon: '🍃' },
      { name: 'Git/GitHub', percentage: 90, icon: '🐙' },
      { name: 'Docker', percentage: 70, icon: '🐋' }
    ]},
    { category: 'AI / ML', items: [
      { name: 'TensorFlow', percentage: 75, icon: '🧠' },
      { name: 'Scikit-Learn', percentage: 80, icon: '📊' },
      { name: 'Pandas/NumPy', percentage: 85, icon: '🐼' }
    ]}
  ];

  return (
    <section className="skills-section section">
      <div className="container">
        <motion.h2 
          className="section-title gradient-text"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          My Skills
        </motion.h2>

        <div className="skills-container wrapper-spacing">
          {skillsData.map((category, idx) => (
            <motion.div 
              key={idx} 
              className="skill-category"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <h3 className="category-title">{category.category}</h3>
              <div className="skills-grid">
                {category.items.map((skill, index) => (
                  <SkillCard key={index} skill={skill} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
