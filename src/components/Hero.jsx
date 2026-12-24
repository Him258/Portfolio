import { useState } from 'react';
import { portfolioData } from '../data';
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

export function Hero() {
  const { profile } = portfolioData;
  const [imgFailed, setImgFailed] = useState(false);
  const showPhoto = Boolean(profile.photo) && !imgFailed;

  return (
    <section id="hero" className="hero" aria-label="Introduction">
      <div className="container hero-grid">
        <div className="fade-up is-visible">
          <div className="status-badge">
            <span className="status-dot" aria-hidden="true" />
            <span>{profile.badge}</span>
          </div>

          <h1 className="hero-title">{profile.name}</h1>

          <p className="hero-subtitle">
            {profile.role}, <span className="hero-subtitle-accent">{profile.location}</span>
          </p>

          <div className="hero-actions">
            <a
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              className="btn btn-primary"
            >
              <DownloadIcon />
              <span>Download Resume</span>
            </a>
            <a href="#projects" className="btn btn-secondary">
              View Projects
            </a>
            <a href="#contact" className="btn btn-ghost">
              Contact
            </a>
          </div>

          <div className="hero-socials">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              aria-label="GitHub profile"
            >
              <GitHubIcon />
              <span>GitHub</span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="social-pill"
              aria-label={`Send email to ${profile.email}`}
            >
              <MailIcon size={15} />
              <span>Email</span>
            </a>
          </div>
        </div>

        <div className="hero-visual fade-up is-visible">
          <div className="avatar-ring">
            <div className="avatar-inner">
              {showPhoto ? (
                <img
                  src={profile.photo}
                  alt={profile.name}
                  className="avatar-img"
                  onError={() => setImgFailed(true)}
                />
              ) : (
                <span className="avatar-initials" aria-label={profile.name}>
                  {profile.initials}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
