import React, { useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons';
import {
  faDiscord,
  faGithub,
  faInstagram,
  faLinkedin,
  faXTwitter,
} from '@fortawesome/free-brands-svg-icons';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

export const scrollToSectionId = (sectionId) => {
  const target = document.getElementById(sectionId);
  if (!target) return;
  const headerOffset = 80;
  const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
  const prefersReduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({
    top: Math.max(0, top),
    behavior: prefersReduced ? 'auto' : 'smooth',
  });
};

const Navbar = ({ activeSection }) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isDrawerOpen) {
      if (!dialog.open && typeof dialog.showModal === 'function') {
        dialog.showModal();
      }
    } else if (dialog.open && typeof dialog.close === 'function') {
      dialog.close();
    }
  }, [isDrawerOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const handleClose = () => setIsDrawerOpen(false);
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, []);

  const handleNavClick = (event, sectionId) => {
    event.preventDefault();
    setIsDrawerOpen(false);
    scrollToSectionId(sectionId);
  };

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) {
      setIsDrawerOpen(false);
    }
  };

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <div className="header-inner">
        <a
          className="brand-link"
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          aria-label="Aman Bhatt Portfolio Home"
        >
          <img
            className="brand-logo"
            src={PROFILE.logoImg}
            alt="Aman Bhatt Portfolio Logo"
            width="148"
            height="42"
          />
        </a>

        <nav className="desktop-nav" aria-label="Primary">
          <ul className="nav-list">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    className={`nav-link${isActive ? ' active' : ''}`}
                    href={`#${item.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => handleNavClick(e, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="header-actions">
          <a
            className="btn btn-secondary btn-sm"
            href="#service"
            onClick={(e) => handleNavClick(e, 'service')}
          >
            Services
          </a>
          <a
            className="btn btn-primary btn-sm"
            href="#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
          >
            Get in Touch
          </a>
          <a
            className="btn btn-accent btn-sm"
            href="#hire"
            onClick={(e) => handleNavClick(e, 'hire')}
          >
            Hire Me
          </a>
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-label="Open navigation menu"
          aria-expanded={isDrawerOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setIsDrawerOpen(true)}
        >
          <FontAwesomeIcon icon={faBars} aria-hidden="true" />
        </button>
      </div>

      <dialog
        id="mobile-nav-drawer"
        ref={dialogRef}
        className="mobile-drawer"
        aria-label="Mobile navigation"
        onClick={handleBackdropClick}
      >
        <div className="mobile-drawer-panel">
          <div className="mobile-drawer-header">
            <span className="mobile-drawer-title">Navigation</span>
            <button
              type="button"
              className="drawer-close-btn"
              aria-label="Close navigation menu"
              onClick={() => setIsDrawerOpen(false)}
            >
              <FontAwesomeIcon icon={faXmark} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile">
            <ul className="mobile-nav-list">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      className={`mobile-nav-link${isActive ? ' active' : ''}`}
                      href={`#${item.id}`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={(e) => handleNavClick(e, item.id)}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
              <li>
                <a
                  className="mobile-nav-link"
                  href="#service"
                  onClick={(e) => handleNavClick(e, 'service')}
                >
                  Services
                </a>
              </li>
            </ul>
          </nav>

          <div className="mobile-drawer-actions">
            <a
              className="btn btn-primary"
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
            >
              Get in Touch
            </a>
            <a
              className="btn btn-accent"
              href="#hire"
              onClick={(e) => handleNavClick(e, 'hire')}
            >
              Hire Me
            </a>
          </div>

          <div className="mobile-drawer-socials" aria-label="Social links">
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
      </dialog>
    </header>
  );
};

export default Navbar;
