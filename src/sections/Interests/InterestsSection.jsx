import { INTERESTS } from '../../data/portfolio.js';
import './InterestsSection.css';

export function InterestsSection() {
  return (
    <section
      id="interests"
      className="section interests"
      aria-labelledby="interests-heading"
    >
      <div className="container container--wide">
        <div className="interests__header" data-reveal>
          <span className="section-eyebrow">06 // INTERESTS</span>
          <h2 id="interests-heading" className="section-title">
            Focus &amp;{' '}
            <span className="section-title__accent">Direction</span>
          </h2>
        </div>

        <div className="interests__grid">
          {INTERESTS.map((item) => (
            <article key={item.id} className="interest-card" data-reveal>
              <div className="interest-card__head">
                <span className="interest-card__index">{item.index}</span>
                <span className="interest-card__tag">{item.tag}</span>
              </div>
              <h3 className="interest-card__title">{item.title}</h3>
              <p className="interest-card__desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
