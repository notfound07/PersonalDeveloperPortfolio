import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowUpRightFromSquare,
  faBriefcase,
  faCalendarDays,
  faLocationDot,
} from '@fortawesome/free-solid-svg-icons';
import { EXPERIENCES } from '../data/portfolioData';

const ExperienceSection = () => {
  return (
    <section id="experience" className="portfolio-section" tabIndex={-1}>
      <div className="section-container">
        <div className="section-header" data-reveal="up">
          <span className="section-eyebrow">Career &amp; Client Delivery</span>
          <h2 className="section-title">Work Experience</h2>
          <p className="section-subtitle">
            Five client websites and full-stack web applications built, maintained, and deployed in reverse-chronological order.
          </p>
        </div>

        <ol className="experience-timeline">
          {EXPERIENCES.map((exp, index) => (
            <li key={exp.id} className="timeline-item" data-reveal="up">
              <div className="timeline-marker" aria-hidden="true">
                <span className="timeline-number">{String(index + 1).padStart(2, '0')}</span>
              </div>

              <article className="experience-card">
                <div className="experience-top">
                  <div>
                    <span className="category-pill">{exp.category}</span>
                    <h3 className="experience-role">{exp.role}</h3>
                    <p className="experience-company">
                      <FontAwesomeIcon icon={faBriefcase} aria-hidden="true" />
                      <span>{exp.company}</span>
                    </p>
                  </div>

                  <div className="experience-meta">
                    <span className="meta-line">
                      <FontAwesomeIcon icon={faCalendarDays} aria-hidden="true" />
                      <span>{exp.duration}</span>
                    </span>
                    <span className="meta-line">
                      <FontAwesomeIcon icon={faLocationDot} aria-hidden="true" />
                      <span>{exp.location}</span>
                    </span>
                  </div>
                </div>

                <p className="experience-identity">{exp.identity}</p>

                <ul className="experience-bullets">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>

                <div className="experience-links">
                  <a
                    className="btn btn-sm btn-primary"
                    href={exp.website}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit {exp.company}
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" />
                  </a>

                  {exp.relatedUrl && (
                    <a
                      className="btn btn-sm btn-secondary"
                      href={exp.relatedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {exp.relatedLabel}
                      <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ExperienceSection;
