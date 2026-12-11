import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowUpRightFromSquare,
  faAward,
  faCalendarDays,
  faCertificate,
  faGraduationCap,
  faLocationDot,
} from '@fortawesome/free-solid-svg-icons';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData';

const EducationSection = () => {
  return (
    <div className="credentials-band section-alt">
      <section id="education" className="portfolio-section credentials-subsection" tabIndex={-1}>
        <div className="section-container">
          <div className="section-header" data-reveal="up">
            <span className="section-eyebrow">Academic Background</span>
            <h2 className="section-title">Education</h2>
          </div>

          <div className="education-grid">
            {EDUCATION.map((item) => (
              <article key={item.id} className="education-card" data-reveal="up">
                <div className="card-icon-badge" aria-hidden="true">
                  <FontAwesomeIcon icon={faGraduationCap} />
                </div>
                <div className="education-content">
                  <div className="education-top">
                    <span className="duration-badge">
                      <FontAwesomeIcon icon={faCalendarDays} aria-hidden="true" />
                      {item.duration}
                    </span>
                    <span className="credential-highlight">
                      {item.detailLabel}: {item.detailValue}
                    </span>
                  </div>
                  <h3 className="education-degree">{item.degree}</h3>
                  <p className="education-institution">{item.institution}</p>
                  <p className="education-meta">
                    <span>Field: {item.field}</span>
                    <span aria-hidden="true">•</span>
                    <span>
                      <FontAwesomeIcon icon={faLocationDot} aria-hidden="true" /> {item.location}
                    </span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="certifications"
        className="portfolio-section credentials-subsection credentials-certifications"
        tabIndex={-1}
      >
        <div className="section-container">
          <div className="section-header" data-reveal="up">
            <span className="section-eyebrow">Verified Learning</span>
            <h2 className="section-title">Certifications</h2>
          </div>

          <div className="certifications-grid">
            {CERTIFICATIONS.map((cert) => (
              <article key={cert.id} className="certification-card" data-reveal="up">
                <div className="certification-main">
                  <div className="card-icon-badge" aria-hidden="true">
                    <FontAwesomeIcon icon={faCertificate} />
                  </div>
                  <div>
                    <h3 className="certification-title">{cert.title}</h3>
                    <p className="certification-provider">
                      <FontAwesomeIcon icon={faAward} aria-hidden="true" />
                      <span>{cert.provider}</span>
                      <span aria-hidden="true">•</span>
                      <span>{cert.date}</span>
                    </p>
                  </div>
                </div>

                {cert.url && (
                  <a
                    className="btn btn-sm btn-secondary"
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Certificate
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" />
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default EducationSection;
