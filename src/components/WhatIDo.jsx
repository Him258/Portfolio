import { portfolioData } from '../data';
import { CodeIcon, DesignIcon, ServerIcon } from './Icons';

function ServiceIcon({ icon }) {
  if (icon === 'server') return <ServerIcon />;
  if (icon === 'design') return <DesignIcon />;
  return <CodeIcon />;
}

export function WhatIDo() {
  const { whatIDo, otherSkills } = portfolioData;

  return (
    <section id="services" className="section section-alt" aria-labelledby="services-heading">
      <div className="container">
        <div className="section-header fade-up">
          <span className="section-kicker">Skills</span>
          <h2 id="services-heading" className="section-title">
            What I Do
          </h2>
        </div>

        <div className="services-grid">
          {whatIDo.map((item) => (
            <article key={item.id} className="card fade-up">
              <div className="service-icon">
                <ServiceIcon icon={item.icon} />
              </div>
              <h3 className="card-title">{item.title}</h3>
              <ul className="tag-list" aria-label={`${item.title} skills`}>
                {item.skills.map((skill) => (
                  <li key={skill} className="tag tag-accent">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="other-skills-card fade-up">
          <h3 className="other-skills-label">Other skills</h3>
          <ul className="tag-list" aria-label="Other skills and tools">
            {otherSkills.map((skill) => (
              <li key={skill} className="tag">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
