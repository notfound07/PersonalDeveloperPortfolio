import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faDiscord,
  faGithub,
  faInstagram,
  faLinkedin,
  faXTwitter,
} from '@fortawesome/free-brands-svg-icons';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import { scrollToSectionId } from './Navbar';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="section-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img
              className="footer-logo"
              src={PROFILE.logoImg}
              alt="Aman Bhatt Portfolio Logo"
              width="210"
              height="60"
              loading="lazy"
              decoding="async"
            />
            <p className="footer-tagline">
              {PROFILE.name} — {PROFILE.headline} &amp; {PROFILE.additionalTitle}.
            </p>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Quick Navigation</h3>
            <ul className="footer-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSectionId(item.id);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Personal Info</h3>
            <ul className="footer-contact-list">
              <li>
                <strong>Email:</strong>{' '}
                <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              </li>
              <li>
                <strong>Phone:</strong>{' '}
                <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
              </li>
              <li>
                <strong>Location:</strong> {PROFILE.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} {PROFILE.name} — Personal Developer Portfolio. All rights reserved.
          </p>

          <div className="footer-socials" aria-label="Social media profiles">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FontAwesomeIcon icon={faLinkedin} />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FontAwesomeIcon icon={faGithub} />
            </a>
            <a
              href={PROFILE.discord}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Discord"
            >
              <FontAwesomeIcon icon={faDiscord} />
            </a>
            <a
              href={PROFILE.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
            >
              <FontAwesomeIcon icon={faXTwitter} />
            </a>
            <a
              href={PROFILE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FontAwesomeIcon icon={faInstagram} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
