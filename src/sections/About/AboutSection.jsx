import { IDENTITY } from '../../data/portfolio.js';
import './AboutSection.css';

export function AboutSection() {
  return (
    <section id="about" className="section about" aria-labelledby="about-heading">
      <div className="container container--wide">
        <div className="about__grid">
          <div className="about__media-col" data-reveal>
            <div className="about__photo-frame">
              <div className="about__photo-tag" aria-hidden="true">
                <span>ARCHIVE // 02</span>
                <span>IDENTITY</span>
              </div>
              <div className="about__photo-wrap">
                <img
                  src={IDENTITY.media.fullBody.src}
                  width={IDENTITY.media.fullBody.width}
                  height={IDENTITY.media.fullBody.height}
                  alt={IDENTITY.media.fullBody.alt}
                  className="about__photo"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>

          <div className="about__content-col">
            <div data-reveal>
              <span className="section-eyebrow">02 // ABOUT ME</span>
              <h2 id="about-heading" className="section-title">
                Building Games,{' '}
                <span className="section-title__accent">Exploring Systems</span>
              </h2>
            </div>

            <p className="about__bio" data-reveal>
              {IDENTITY.aboutBio}
            </p>

            <div className="about__education-card" data-reveal>
              <div className="about__edu-header">
                <span className="about__edu-label">EDUCATION // CURRENT</span>
                <span className="about__edu-badge">{IDENTITY.education.status}</span>
              </div>
              <h3 className="about__edu-degree">{IDENTITY.education.degree}</h3>
              <p className="about__edu-school">{IDENTITY.education.institution}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
