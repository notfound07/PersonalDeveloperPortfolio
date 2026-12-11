import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUpRightFromSquare, faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import { SERVICES } from '../data/portfolioData';
import { scrollToSectionId } from './Navbar';

const ServicesSection = () => {
  return (
    <>
      <section id="service" className="portfolio-section" tabIndex={-1}>
        <div className="section-container">
          <div className="section-header" data-reveal="up">
            <span className="section-eyebrow">What I Offer</span>
            <h2 className="section-title">My Services</h2>
            <p className="section-subtitle">
              End-to-end website engineering, UI design, and reliable hosting &amp; deployment for businesses and startups.
            </p>
          </div>

          <div className="services-grid">
            {SERVICES.map((service, index) => (
              <article
                key={service.id}
                className={`service-card ${index % 2 === 1 ? 'service-float-alt' : 'service-float'}`}
                data-reveal="up"
              >
                <div className="service-media">
                  <img
                    className="service-image"
                    src={service.image}
                    alt={service.alt}
                    width="600"
                    height="360"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="service-content">
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-description">{service.description}</p>
                  <p className="service-note">{service.ctaNote}</p>
                  <div className="service-actions">
                    <a
                      className="btn btn-sm btn-primary"
                      href={service.mailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Ping Me
                      <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="hire" className="hire-section" tabIndex={-1}>
        <div className="section-container">
          <div className="hire-banner" data-reveal="up">
            <div className="hire-copy">
              <span className="section-eyebrow">Open to Opportunities</span>
              <h2 className="hire-heading">
                I&apos;m Available for Freelance Work and Software Engineering Roles
              </h2>
              <p className="hire-subtext">
                Looking for a Frontend Engineer or Full-Stack Web Developer to build or modernize a product? Let&apos;s connect.
              </p>
            </div>

            <div className="hire-actions">
              <a
                className="btn btn-primary btn-lg"
                href="https://mail.google.com/mail/?view=cm&fs=1&to=amanbhatt199916@gmail.com&su=Freelance%20or%20Job%20Hiring%20Inquiry"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FontAwesomeIcon icon={faPaperPlane} aria-hidden="true" />
                Ping Me
              </a>
              <a
                className="btn btn-outline btn-lg"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSectionId('contact');
                }}
              >
                Contact Form
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServicesSection;
