import { useState } from 'react';
import { portfolioData } from '../data';
import {
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from './Icons';

export function Contact() {
  const { profile } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-header fade-up">
          <span className="section-kicker">Get In Touch</span>
          <h2 id="contact-heading" className="section-title">
            Contact
          </h2>
        </div>

        <div className="contact-grid">
          <div className="contact-list fade-up">
            <div className="contact-row">
              <div className="contact-icon">
                <MailIcon />
              </div>
              <div className="contact-info">
                <span className="contact-label">Email</span>
                <a
                  href={`mailto:${profile.email}`}
                  className="contact-value contact-value-link"
                >
                  {profile.email}
                </a>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={handleCopyEmail}
                aria-label={copied ? 'Email copied' : 'Copy email address'}
                title={copied ? 'Copied' : 'Copy email'}
              >
                {copied ? <CheckIcon /> : <CopyIcon />}
              </button>
            </div>

            <div className="contact-row">
              <div className="contact-icon">
                <PhoneIcon />
              </div>
              <div className="contact-info">
                <span className="contact-label">Phone</span>
                <div className="contact-phones">
                  {profile.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="contact-value contact-value-link"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="contact-row">
              <div className="contact-icon">
                <MapPinIcon />
              </div>
              <div className="contact-info">
                <span className="contact-label">Location</span>
                <span className="contact-value">{profile.location}</span>
              </div>
            </div>

            <div className="contact-row">
              <div className="contact-icon">
                <LinkedInIcon size={18} />
              </div>
              <div className="contact-info">
                <span className="contact-label">Profiles</span>
                <div className="contact-phones">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-value contact-value-link"
                  >
                    GitHub
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-value contact-value-link"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>

          <aside className="card contact-cta-card fade-up" aria-label="Direct contact actions">
            <div>
              <span className="credential-label">Availability</span>
              <h3 className="card-title">{profile.name}</h3>
              <p>{profile.badge}</p>
            </div>

            <div className="contact-cta-actions">
              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <WhatsAppIcon size={19} />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                className="btn btn-primary"
              >
                <DownloadIcon />
                <span>Download Resume</span>
              </a>
              <div className="hero-socials">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                >
                  <GitHubIcon />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                >
                  <LinkedInIcon />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
