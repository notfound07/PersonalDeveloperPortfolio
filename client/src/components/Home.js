import React, { useEffect, useState } from 'react';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
import SkillsSection from './SkillsSection';
import ExperienceSection from './ExperienceSection';
import ProjectsSection from './ProjectsSection';
import ServicesSection from './ServicesSection';
import EducationSection from './EducationSection';
import ContactSection from './ContactSection';
import Footer from './Footer';
import { NAV_ITEMS } from '../data/portfolioData';
import './Home.css';

const TRACKED_IDS = [...NAV_ITEMS.map((item) => item.id), 'service', 'hire'];

const Home = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = TRACKED_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (sections.length === 0) return undefined;

    if (typeof IntersectionObserver !== 'function') {
      const onScroll = () => {
        const midpoint = window.scrollY + window.innerHeight * 0.35;
        let current = 'home';
        sections.forEach((section) => {
          if (midpoint >= section.offsetTop) {
            current = section.id;
          }
        });
        setActiveSection(current);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const nextId = visible[0].target.id;
          if (NAV_ITEMS.some((item) => item.id === nextId)) {
            setActiveSection(nextId);
          }
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealTargets = Array.from(document.querySelectorAll('[data-reveal]'));

    if (prefersReduced || typeof IntersectionObserver !== 'function') {
      revealTargets.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('reveal-pending');
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    revealTargets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add('is-visible');
      } else {
        el.classList.add('reveal-pending');
        revealObserver.observe(el);
      }
    });

    return () => revealObserver.disconnect();
  }, []);

  return (
    <div className="portfolio-app">
      <Navbar activeSection={activeSection} />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <ServicesSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
