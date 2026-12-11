import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUpRightFromSquare, faCalendarDays } from '@fortawesome/free-solid-svg-icons';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { PROJECT_FILTERS, PROJECTS } from '../data/portfolioData';

const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterGroup === activeFilter);

  const getCount = (filterId) =>
    filterId === 'all'
      ? PROJECTS.length
      : PROJECTS.filter((project) => project.filterGroup === filterId).length;

  return (
    <section id="project" className="portfolio-section section-alt" tabIndex={-1}>
      <div className="section-container">
        <div className="section-header" data-reveal="up">
          <span className="section-eyebrow">Featured &amp; Archived Work</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Client websites, utility tools, full-stack web apps, and early builds preserved from my development journey.
          </p>
        </div>

        <div className="project-filters" role="group" aria-label="Filter projects by category">
          {PROJECT_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                className={`filter-pill${isSelected ? ' active' : ''}`}
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(filter.id)}
              >
                <span>{filter.label}</span>
                <span className="filter-count">{getCount(filter.id)}</span>
              </button>
            );
          })}
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-media">
                <img
                  className="project-screenshot"
                  src={project.image}
                  alt={project.imageAlt}
                  width="1200"
                  height="750"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="project-body">
                <div className="project-meta-top">
                  <span className="category-pill">{project.category}</span>
                  {project.featured && <span className="featured-tag">Featured</span>}
                </div>

                <h3 className="project-name">{project.name}</h3>

                {project.duration && (
                  <p className="project-duration">
                    <FontAwesomeIcon icon={faCalendarDays} aria-hidden="true" />
                    <span>{project.duration}</span>
                  </p>
                )}

                <p className="project-description">{project.description}</p>

                <ul className="project-tech-list" aria-label={`Technologies used in ${project.name}`}>
                  {project.technologies.map((tech) => (
                    <li key={tech} className="tech-tag">
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="project-actions">
                  <a
                    className="btn btn-sm btn-accent"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.liveLabel || 'Live Demo'}
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" />
                  </a>

                  {project.codeUrl && (
                    <a
                      className="btn btn-sm btn-secondary"
                      href={project.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FontAwesomeIcon icon={faGithub} aria-hidden="true" />
                      Code
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
