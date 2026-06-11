import React from 'react';
import { Database, Terminal, Cpu, Settings, Code, Layers, Server, Globe } from 'lucide-react';
import './Skills.css';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Backend Ecosystem',
      icon: <Server size={22} className="cat-icon-1" />,
      skills: [
        { name: 'Core & Advanced Java', level: 90 },
        { name: 'Spring Boot', level: 85 },
        { name: 'REST APIs', level: 88 },
        { name: 'Spring MVC & Data', level: 80 }
      ]
    },
    {
      title: 'Frontend & UI',
      icon: <Globe size={22} className="cat-icon-2" />,
      skills: [
        { name: 'JavaScript (ES6+)', level: 85 },
        { name: 'React.js', level: 80 },
        { name: 'HTML5 & CSS3', level: 90 },
        { name: 'Responsive Web Design', level: 85 }
      ]
    },
    {
      title: 'Databases & Design',
      icon: <Database size={22} className="cat-icon-3" />,
      skills: [
        { name: 'PostgreSQL', level: 82 },
        { name: 'MySQL', level: 85 },
        { name: 'SQL Query Tuning', level: 80 },
        { name: 'Relational Schema Design', level: 83 }
      ]
    },
    {
      title: 'Developer Tools',
      icon: <Settings size={22} className="cat-icon-4" />,
      skills: [
        { name: 'Git & Version Control', level: 85 },
        { name: 'IntelliJ IDEA / VS Code', level: 90 },
        { name: 'Maven Build Tool', level: 80 },
        { name: 'Postman API Client', level: 88 }
      ]
    }
  ];

  return (
    <section id="skills" className="skills-section">
      {/* Background blur blob */}
      <div className="glow-blob glow-blob-skills"></div>
      
      <div className="container">
        {/* Section Header */}
        <div className="section-header animate-slide-up">
          <h2>My <span className="gradient-text">Skills</span></h2>
          <p>A comprehensive overview of my technical abilities across the full application stack.</p>
        </div>

        <div className="skills-grid grid-2">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="skill-category-card glass animate-slide-up">
              <div className="category-header">
                <div className="category-icon-wrapper">
                  {category.icon}
                </div>
                <h3>{category.title}</h3>
              </div>
              <div className="skills-list">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="skill-progress-bg">
                      <div 
                        className="skill-progress-bar" 
                        style={{ 
                          width: `${skill.level}%`,
                          background: idx === 0 
                            ? 'linear-gradient(90deg, var(--primary) 0%, var(--accent) 100%)'
                            : idx === 1 
                            ? 'linear-gradient(90deg, var(--secondary) 0%, var(--primary) 100%)'
                            : idx === 2
                            ? 'linear-gradient(90deg, var(--accent) 0%, var(--secondary) 100%)'
                            : 'linear-gradient(90deg, var(--primary) 0%, var(--secondary) 100%)'
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
