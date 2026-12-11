import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDatabase, faFileLines, faServer } from '@fortawesome/free-solid-svg-icons';
import {
  faAws,
  faCss3Alt,
  faFigma,
  faHtml5,
  faLinux,
  faNodeJs,
  faPython,
  faReact,
  faSquareJs,
} from '@fortawesome/free-brands-svg-icons';
import { ABOUT_HIGHLIGHTS, PROFILE } from '../data/portfolioData';

const FLOATING_TECH_ICONS = [
  { id: 'html5', label: 'HTML5', icon: faHtml5, color: '#FFD43B', anim: { shake: true } },
  { id: 'css3', label: 'CSS3', icon: faCss3Alt, color: '#0074cc', anim: { fade: true } },
  { id: 'js', label: 'JavaScript', icon: faSquareJs, color: '#ffcd1a', anim: { beat: true } },
  { id: 'react', label: 'React.js', icon: faReact, color: '#57b6ff', anim: { spin: true } },
  { id: 'linux', label: 'Linux', icon: faLinux, color: '#8157ff', anim: { bounce: true } },
  {
    id: 'nodejs',
    label: 'Node.js',
    icon: faNodeJs,
    color: '#1ae0a4',
    anim: { flip: true, spinReverse: true },
  },
  { id: 'database', label: 'Databases', icon: faDatabase, color: '#74C0FC', anim: { shake: true } },
  { id: 'server', label: 'Backend Servers', icon: faServer, color: '#63E6BE', anim: { beatFade: true } },
  { id: 'python', label: 'Python', icon: faPython, color: '#316cd3', anim: { flip: true } },
  { id: 'figma', label: 'Figma', icon: faFigma, color: '#9470ff', anim: { fade: true } },
  { id: 'aws', label: 'AWS', icon: faAws, color: '#d2a80f', anim: { beat: true } },
  {
    id: 'docs',
    label: 'Documentation & Resume',
    icon: faFileLines,
    color: '#328f4a',
    anim: { shake: true },
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="portfolio-section" tabIndex={-1}>
      <div className="section-container">
        <div className="section-header" data-reveal="up">
          <span className="section-eyebrow">Profile &amp; Background</span>
          <h2 className="section-title">About Me</h2>
        </div>

        <div className="about-grid">
          <div className="about-narrative" data-reveal="up">
            <div className="summary-callout">
              <p className="summary-lead">{PROFILE.fullSummary}</p>
            </div>

            <div className="about-highlights">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <article key={item.title} className="about-highlight-card">
                  <h3 className="about-highlight-title">{item.title}</h3>
                  <p className="about-highlight-body">{item.body}</p>
                </article>
              ))}
            </div>
          </div>

          <aside className="about-aside" aria-label="Animated technology stack and quick facts" data-reveal="up">
            <div
              className="floating-box"
              role="region"
              aria-label="Animated technology stack icons: HTML5, CSS3, JavaScript, React, Linux, Node.js, Databases, Servers, Python, Figma, AWS, and Documentation"
            >
              {FLOATING_TECH_ICONS.map((item, idx) => (
                <div
                  key={item.id}
                  className="icon"
                  style={{ '--float-delay': `${(idx % 4) * 0.45}s` }}
                  title={item.label}
                >
                  <FontAwesomeIcon
                    className="icon-logo"
                    icon={item.icon}
                    style={{ color: item.color }}
                    {...item.anim}
                  />
                </div>
              ))}
            </div>

            <div className="aside-card">
              <h3 className="aside-title">Engineering Focus</h3>
              <ul className="focus-facts">
                <li>
                  <span className="focus-fact-label">Primary Role</span>
                  <span className="focus-fact-value">Frontend Engineer / Full-Stack Developer</span>
                </li>
                <li>
                  <span className="focus-fact-label">Client Websites</span>
                  <span className="focus-fact-value">5 Production Websites &amp; Web Apps</span>
                </li>
                <li>
                  <span className="focus-fact-label">Domains</span>
                  <span className="focus-fact-value">
                    E-commerce, Fashion, Home Décor, Luxury Products &amp; Online Education
                  </span>
                </li>
                <li>
                  <span className="focus-fact-label">Deployment</span>
                  <span className="focus-fact-value">Hostinger, Render, AWS EC2 &amp; GitHub Pages</span>
                </li>
                <li>
                  <span className="focus-fact-label">Education</span>
                  <span className="focus-fact-value">MCA (IGNOU) &amp; BCA (GGSIPU)</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
