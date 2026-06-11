import React, { useState, useEffect } from 'react';
import { Mail, ArrowRight, Play, Award } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import './Hero.css';
import profilePic from '../assets/profile.jpg';

export default function Hero() {
  const words = ['Full-Stack Java Developer', 'Spring Boot Engineer', 'React & JS Builder'];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const typingSpeed = 100;
  const deletingSpeed = 50;
  const pauseTime = 1500;

  useEffect(() => {
    let timer;
    const activeWord = words[currentWordIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(activeWord.substring(0, currentText.length - 1));
      }, deletingSpeed);
    } else {
      timer = setTimeout(() => {
        setCurrentText(activeWord.substring(0, currentText.length + 1));
      }, typingSpeed);
    }

    if (!isDeleting && currentText === activeWord) {
      timer = setTimeout(() => setIsDeleting(true), pauseTime);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex]);

  return (
    <section id="home" className="hero-section container">
      {/* Background Glowing Blobs */}
      <div className="glow-blob glow-blob-1"></div>
      <div className="glow-blob glow-blob-2"></div>

      <div className="hero-grid grid-2">
        {/* Left Side: Content */}
        <div className="hero-content animate-slide-up">
          <div className="badge glass">
            <Award size={14} className="badge-icon" />
            <span>Open to Work • Full-Stack</span>
          </div>
          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text">Abhinash Panigrahi</span>
          </h1>
          <h2 className="hero-subtitle">
            <span className="typed-text">{currentText}</span>
            <span className="cursor">|</span>
          </h2>
          <p className="hero-description">
            Building robust, scalable, and user-centric web applications with clean code & modern technologies. Specializing in Java, Spring Boot microservices, and React.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View My Work <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Let's Connect
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/AbhinashCodeX" target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="GitHub">
              <GithubIcon size={20} />
            </a>
            <a href="https://linkedin.com/in/abhinash-panigrahi" target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="LinkedIn">
              <LinkedinIcon size={20} />
            </a>
            <a href="mailto:abhinashpanigrahi9@gmail.com" className="social-icon-btn" aria-label="Email">
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Right Side: Photo Card */}
        <div className="hero-visual">
          <div className="photo-card-wrapper animate-float">
            <div className="photo-card glass">
              <img src={profilePic} alt="Abhinash Panigrahi" className="profile-img" />
              <div className="photo-info glass">
                <div className="indicator-pulse"></div>
                <div className="photo-info-text">
                  <h3>Abhinash Panigrahi</h3>
                  <p>Bhubaneshwar, India</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
