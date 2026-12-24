import { portfolioData } from '../data';

export function Footer() {
  const { profile } = portfolioData;
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          © {year} {profile.name}
        </p>

        <div className="footer-links">
          <a href="#hero" className="footer-link">
            Home
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="footer-link">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
