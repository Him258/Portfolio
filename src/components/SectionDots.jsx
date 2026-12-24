import { portfolioData } from '../data';

export function SectionDots({ activeSection }) {
  const { sections } = portfolioData;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <nav className="section-dots" aria-label="Section navigation">
      {sections.map((section) => {
        const isActive = activeSection === section.id;
        return (
          <button
            key={section.id}
            type="button"
            className={`section-dot-btn ${isActive ? 'is-active' : ''}`}
            onClick={() => scrollToSection(section.id)}
            aria-label={`Scroll to ${section.label}`}
            aria-current={isActive ? 'true' : undefined}
          >
            <span className="section-dot-tooltip" aria-hidden="true">
              {section.label}
            </span>
            <span className="section-dot" aria-hidden="true" />
          </button>
        );
      })}
    </nav>
  );
}
