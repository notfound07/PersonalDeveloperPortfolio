import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowRight,
  faDownload,
  faEnvelope,
  faLocationDot,
} from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { PROFILE } from '../data/portfolioData';
import { scrollToSectionId } from './Navbar';

const HeroSection = () => {
  return (
    <section id="home" className="hero-section" tabIndex={-1}>
      <div className="section-container">
        <div className="hero-card">
          <div className="hero-meta-row">
            <span className="status-badge">
              <span className="status-dot" aria-hidden="true" />
              Available for Full-Time &amp; Freelance Roles
            </span>
            <span className="location-pill">
              <FontAwesomeIcon icon={faLocationDot} aria-hidden="true" />
              {PROFILE.location}
            </span>
          </div>

          <p className="hero-name">{PROFILE.name}</p>
          <h1 className="hero-heading">{PROFILE.headline}</h1>
          <p className="hero-additional-title">{PROFILE.additionalTitle}</p>
          <p className="hero-supporting-heading">{PROFILE.supportingHeading}</p>
          <p className="hero-description">{PROFILE.heroDescription}</p>

          <ul className="specialization-list" aria-label="Core specializations">
            {PROFILE.specializations.map((item) => (
              <li key={item} className="spec-chip">
                {item}
              </li>
            ))}
          </ul>

          <div className="hero-actions">
            <a
              href="#project"
              className="btn btn-primary btn-lg"
              onClick={(e) => {
                e.preventDefault();
                scrollToSectionId('project');
              }}
            >
              View My Projects
              <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
            </a>

            <a
              href={PROFILE.resumePdf}
              download="Aman-Bhatt-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-lg"
            >
              <FontAwesomeIcon icon={faDownload} aria-hidden="true" />
              Download Resume
            </a>

            <a
              href="#contact"
              className="btn btn-outline btn-lg"
              onClick={(e) => {
                e.preventDefault();
                scrollToSectionId('contact');
              }}
            >
              Contact Me
            </a>
          </div>

          <div className="hero-connect" aria-label="Direct profiles">
            <a
              className="social-pill"
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FontAwesomeIcon icon={faLinkedin} aria-hidden="true" />
              LinkedIn
            </a>
            <a
              className="social-pill"
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FontAwesomeIcon icon={faGithub} aria-hidden="true" />
              GitHub
            </a>
            <a className="social-pill" href={`mailto:${PROFILE.email}`}>
              <FontAwesomeIcon icon={faEnvelope} aria-hidden="true" />
              {PROFILE.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
