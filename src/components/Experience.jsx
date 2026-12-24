import { portfolioData } from '../data';

export function Experience() {
  const { experience, education, certificate } = portfolioData;

  return (
    <section
      id="experience"
      className="section section-alt"
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <div className="section-header fade-up">
          <span className="section-kicker">Background</span>
          <h2 id="experience-heading" className="section-title">
            Experience
          </h2>
        </div>

        <div className="timeline">
          {experience.map((item) => (
            <article key={`${item.company}-${item.period}`} className="card timeline-item fade-up">
              <span className="timeline-node" aria-hidden="true" />
              <div className="exp-header">
                <div>
                  <h3 className="exp-role">{item.role}</h3>
                  <p className="exp-company">{item.company}</p>
                </div>
                <span className="exp-period">{item.period}</span>
              </div>
              <ul className="exp-points">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="credentials-grid">
          <article className="card fade-up">
            <span className="credential-label">Education</span>
            <h3 className="credential-title">{education.degree}</h3>
            <p className="credential-sub">{education.institution}</p>
            <p className="credential-meta">{education.period}</p>
          </article>

          <article className="card fade-up">
            <span className="credential-label">Certificate</span>
            <h3 className="credential-title">{certificate.title}</h3>
            <p className="credential-sub">{certificate.issuer}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
