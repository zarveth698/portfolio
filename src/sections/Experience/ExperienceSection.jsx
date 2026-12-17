import { EXPERIENCE_ENTRY } from '../../data/portfolio.js';
import './ExperienceSection.css';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="section experience"
      aria-labelledby="experience-heading"
    >
      <div className="container container--wide">
        <div className="experience__header" data-reveal>
          <span className="section-eyebrow">03 // EXPERIENCE</span>
          <h2 id="experience-heading" className="section-title">
            Organizational{' '}
            <span className="section-title__accent">Leadership</span>
          </h2>
        </div>

        <div className="experience__timeline" data-reveal>
          <div className="experience__rail" aria-hidden="true">
            <span className="experience__node" />
            <span className="experience__line" />
          </div>

          <article className="experience__card">
            <div className="experience__top">
              <div>
                <p className="experience__org">{EXPERIENCE_ENTRY.organization}</p>
                <h3 className="experience__role">{EXPERIENCE_ENTRY.role}</h3>
              </div>
              <span className="experience__period">{EXPERIENCE_ENTRY.period}</span>
            </div>

            <div className="experience__details">
              <div className="experience__block">
                <h4 className="experience__block-title">Organization Context</h4>
                <p className="experience__block-text">
                  {EXPERIENCE_ENTRY.organizationContext}
                </p>
              </div>

              <div className="experience__block">
                <h4 className="experience__block-title">Role Scope</h4>
                <p className="experience__block-text">
                  {EXPERIENCE_ENTRY.responsibility}
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
