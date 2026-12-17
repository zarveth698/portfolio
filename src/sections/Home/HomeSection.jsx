import { IDENTITY } from '../../data/portfolio.js';
import './HomeSection.css';

export function HomeSection({ onNavigate }) {
  return (
    <section id="home" className="section hero" aria-labelledby="hero-heading">
      <div className="hero__watermark" aria-hidden="true">
        <span>{IDENTITY.brand}</span>
      </div>

      <div className="container container--wide hero__grid">
        <div className="hero__content">
          <div className="hero__eyebrow-row" data-hero-reveal>
            <span className="section-eyebrow">{IDENTITY.brand} // PORTFOLIO</span>
            <span className="hero__status-pill">BSCS · COMSATS ABBOTTABAD</span>
          </div>

          <h1 id="hero-heading" className="hero__title" data-hero-reveal>
            <span className="hero__title-line">Muhammad</span>
            <span className="hero__title-line hero__title-line--accent">
              Khawar Raza
            </span>
          </h1>

          <p className="hero__tagline" data-hero-reveal>
            {IDENTITY.tagline}
          </p>

          <ul className="hero__descriptors" aria-label="Professional identity" data-hero-reveal>
            {IDENTITY.descriptors.map((role) => (
              <li key={role} className="hero__descriptor">
                <span className="hero__descriptor-dot" aria-hidden="true" />
                <span>{role}</span>
              </li>
            ))}
          </ul>

          <div className="hero__actions" data-hero-reveal>
            <a
              href="#projects"
              className="mech-btn mech-btn--primary"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('projects');
              }}
            >
              <span>Explore Projects</span>
              <span className="mech-btn__icon" aria-hidden="true">
                ↗
              </span>
            </a>

            <a
              href="#contact"
              className="mech-btn"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
            >
              <span>Get in Touch</span>
              <span className="mech-btn__icon" aria-hidden="true">
                →
              </span>
            </a>
          </div>
        </div>

        <div className="hero__visual" data-hero-portrait>
          <div className="hero__portrait-frame">
            <div className="hero__portrait-header" aria-hidden="true">
              <span>ID // ZARVETH-01</span>
              <span>PK // TECH</span>
            </div>

            <div className="hero__portrait-media">
              <img
                src={IDENTITY.media.portrait.src}
                width={IDENTITY.media.portrait.width}
                height={IDENTITY.media.portrait.height}
                alt={IDENTITY.media.portrait.alt}
                className="hero__portrait-img"
                fetchPriority="high"
                decoding="async"
              />
            </div>

            <div className="hero__portrait-footer">
              <span className="hero__portrait-brand">{IDENTITY.brand}</span>
              <span className="hero__portrait-role">Unity 3D &amp; CS Student</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container container--wide hero__scroll-cue">
        <a
          href="#about"
          className="hero__scroll-link"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('about');
          }}
        >
          <span className="hero__scroll-line" aria-hidden="true" />
          <span>Scroll to explore</span>
        </a>
      </div>
    </section>
  );
}
