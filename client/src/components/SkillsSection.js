import React from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import SkillIcon from './SkillIcon';

const SkillsSection = () => {
  return (
    <section id="skills" className="portfolio-section section-alt" tabIndex={-1}>
      <div className="section-container">
        <div className="section-header" data-reveal="up">
          <span className="section-eyebrow">Technical Capabilities</span>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">
            Technologies, frameworks, databases, and deployment tools used across freelance client platforms and full-stack applications.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category) => (
            <article key={category.id} className="skill-card" data-reveal="up">
              <div className="skill-card-header">
                <span className="skill-card-icon">
                  <SkillIcon iconKey={category.iconKey} />
                </span>
                <h3 className="skill-card-title">{category.title}</h3>
              </div>

              <ul className="skill-chip-list">
                {category.skills.map((skill) => (
                  <li key={skill.name} className="skill-chip">
                    <SkillIcon
                      iconKey={skill.iconKey}
                      color={skill.color}
                      anim={skill.anim}
                      className="skill-chip-icon"
                    />
                    <span>{skill.name}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
