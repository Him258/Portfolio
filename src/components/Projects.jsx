import { useMemo, useState } from 'react';
import { portfolioData } from '../data';
import { ExternalLinkIcon, GitHubIcon } from './Icons';

export function Projects() {
  const { projects, projectCategories } = portfolioData;
  const [activeCategory, setActiveCategory] = useState('All');

  const counts = useMemo(() => {
    const map = { All: projects.length };
    projectCategories.forEach((cat) => {
      if (cat !== 'All') {
        map[cat] = projects.filter((p) => p.category === cat).length;
      }
    });
    return map;
  }, [projects, projectCategories]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory, projects]);

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <div className="projects-top fade-up">
          <div className="section-header">
            <span className="section-kicker">Selected Work</span>
            <h2 id="projects-heading" className="section-title">
              Projects
            </h2>
          </div>

          <div className="filter-bar" role="group" aria-label="Filter projects by category">
            {projectCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  className={`filter-btn ${isActive ? 'is-active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                >
                  <span>{category}</span>
                  <span className="filter-count">{counts[category]}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article key={project.title} className="card project-card fade-up is-visible">
              <div className="project-meta">
                <span className="tag tag-accent">{project.category}</span>
                {project.status && <span className="status-pill">{project.status}</span>}
              </div>

              <h3 className="card-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>

              <ul className="tag-list" aria-label={`${project.title} technologies`}>
                {project.stack.map((tech) => (
                  <li key={tech} className="tag">
                    {tech}
                  </li>
                ))}
              </ul>

              {project.github && (
                <div className="project-footer">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <GitHubIcon size={15} />
                    <span>View on GitHub</span>
                    <ExternalLinkIcon size={13} />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
