import React, { useState } from 'react';
import { ExternalLink, Folder, Code } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import './Projects.css';

export default function Projects() {
  const [filter, setFilter] = useState('all');

  const projectsData = [
    {
      id: 1,
      title: 'E-Commerce Microservices Platform',
      category: 'backend',
      description: 'A cloud-native e-commerce backend built with Spring Boot, Spring Cloud (Eureka Registry, Gateway), and PostgreSQL. Features dynamic catalog management, order processing, and payment gateway simulation.',
      tech: ['Java', 'Spring Boot', 'Spring Cloud', 'PostgreSQL', 'Docker'],
      github: 'https://github.com/AbhinashCodeX',
      demo: '#'
    },
    {
      id: 2,
      title: 'Real-Time Kanban Task Manager',
      category: 'frontend',
      description: 'A collaborative project planning application. Built with React and CSS, supported by Spring Boot API. Supports drag-and-drop workflow lanes, task assignments, and activity history.',
      tech: ['React', 'JavaScript', 'Spring Boot', 'MySQL', 'REST APIs'],
      github: 'https://github.com/AbhinashCodeX',
      demo: '#'
    },
    {
      id: 3,
      title: 'Data Analytics Dashboard',
      category: 'backend',
      description: 'An enterprise ingestion engine that processes structured business telemetry. Performs high-speed database aggregation queries on PostgreSQL and plots interactive trend lines and graphs.',
      tech: ['Java', 'Spring Boot', 'JDBC', 'PostgreSQL', 'React'],
      github: 'https://github.com/AbhinashCodeX',
      demo: '#'
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projectsData 
    : projectsData.filter(p => p.category === filter);

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header animate-slide-up">
          <h2>Featured <span className="gradient-text">Projects</span></h2>
          <p>Explore some of the applications and full-stack systems I have designed and built.</p>
        </div>

        {/* Filter Controls */}
        <div className="filter-controls animate-slide-up">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Works
          </button>
          <button 
            className={`filter-btn ${filter === 'backend' ? 'active' : ''}`}
            onClick={() => setFilter('backend')}
          >
            Java & Backend
          </button>
          <button 
            className={`filter-btn ${filter === 'frontend' ? 'active' : ''}`}
            onClick={() => setFilter('frontend')}
          >
            React & Frontend
          </button>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid grid-3">
          {filteredProjects.map((project) => (
            <div key={project.id} className="project-card glass animate-slide-up">
              {/* Card Header Illustration */}
              <div className="project-card-header">
                <Folder className="folder-icon" size={36} />
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noreferrer" title="View Source Code" className="project-link-btn">
                    <GithubIcon size={18} />
                  </a>
                  <a href={project.demo} title="View Live Demo" className="project-link-btn">
                    <ExternalLink size={18} />
                  </a>
                </div>
              </div>

              {/* Card Info */}
              <div className="project-card-body">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>

              {/* Tech Badges */}
              <div className="project-card-footer">
                <div className="tech-badge-container">
                  {project.tech.map((t, idx) => (
                    <span key={idx} className="tech-badge">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
