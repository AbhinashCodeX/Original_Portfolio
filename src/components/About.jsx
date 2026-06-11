import React from 'react';
import { MapPin, BookOpen, Building, ShieldCheck, Mail, Database, Terminal, Layout } from 'lucide-react';
import './About.css';

export default function About() {
  const highlights = [
    { icon: <MapPin size={20} />, label: 'Location', val: 'Bhubaneshwar, Odisha, India' },
    { icon: <Building size={20} />, label: 'Organization', val: 'Oasys Tech Solutions Pvt. Ltd.' },
    { icon: <BookOpen size={20} />, label: 'Education', val: 'Sri Sri University' },
    { icon: <ShieldCheck size={20} />, label: 'Status', val: 'Open to Opportunities' },
  ];

  const focusCards = [
    {
      icon: <Terminal size={24} />,
      title: 'Backend Mastery',
      desc: 'Expertise in building scalable REST APIs and microservice patterns using Core/Advanced Java & Spring Boot.',
      color: 'var(--primary)'
    },
    {
      icon: <Layout size={24} />,
      title: 'Modern Frontend',
      desc: 'Crafting responsive user interfaces with smooth interaction designs using React, JavaScript (ES6+), and CSS3.',
      color: 'var(--secondary)'
    },
    {
      icon: <Database size={24} />,
      title: 'Database & Storage',
      desc: 'Structuring efficient relational databases and query optimizations using PostgreSQL and MySQL schemas.',
      color: 'var(--accent)'
    }
  ];

  return (
    <section id="about" className="about-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header animate-slide-up">
          <h2>About <span className="gradient-text">Me</span></h2>
          <p>Passionate developer bridging backend robustness with rich frontend interactive experiences.</p>
        </div>

        <div className="about-grid grid-2">
          {/* Left: Bio & Details */}
          <div className="about-bio animate-slide-up">
            <h3 className="about-subtitle">My Journey</h3>
            <p className="bio-text">
              I am an aspiring **Full-Stack Java Developer** based in Bhubaneshwar. I thrive on translating complex database structures and server architecture into efficient, developer-friendly endpoints, while keeping front-end design intuitive and snappy.
            </p>
            <p className="bio-text">
              Through my education at **Sri Sri University** and hands-on experiences at **Oasys Tech Solutions Pvt. Ltd.**, I have honed my competencies in the Java ecosystem (Core & Advanced Java, Spring Boot microservices) and JavaScript applications. I'm always looking forward to building projects that solve real-world problems.
            </p>

            <div className="highlights-grid">
              {highlights.map((h, idx) => (
                <div key={idx} className="highlight-item glass">
                  <div className="highlight-icon">{h.icon}</div>
                  <div className="highlight-text">
                    <span className="highlight-label">{h.label}</span>
                    <span className="highlight-val">{h.val}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Technical Focus Cards */}
          <div className="about-focus animate-slide-up">
            <h3 className="about-subtitle">Focus Areas</h3>
            <div className="focus-cards-stack">
              {focusCards.map((c, idx) => (
                <div key={idx} className="focus-card glass" style={{ '--card-glow': c.color }}>
                  <div className="focus-icon-box" style={{ color: c.color, backgroundColor: `rgba(from ${c.color} r g b / 0.1)` }}>
                    {c.icon}
                  </div>
                  <div className="focus-info">
                    <h4>{c.title}</h4>
                    <p>{c.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
