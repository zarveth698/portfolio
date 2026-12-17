import { SKILLS_DATA } from '../../data/portfolio.js';
import './SkillsSection.css';

export function SkillsSection() {
  return (
    <section id="skills" className="section skills" aria-labelledby="skills-heading">
      <div className="container container--wide">
        <div className="skills__header" data-reveal>
          <span className="section-eyebrow">04 // SKILLS</span>
          <h2 id="skills-heading" className="section-title">
            Core{' '}
            <span className="section-title__accent">Capabilities</span>
          </h2>
        </div>

        <div className="skills__groups">
          <div className="skills__group" data-reveal>
            <div className="skills__group-head">
              <h3 className="skills__group-title">Main Skills</h3>
              <span className="skills__group-tag">PRIMARY STACK</span>
            </div>

            <div className="skills__grid skills__grid--main">
              {SKILLS_DATA.main.map((skill) => (
                <article key={skill.name} className="skill-card skill-card--main">
                  <div className="skill-card__top">
                    <h4 className="skill-card__name">{skill.name}</h4>
                    {skill.level && (
                      <span className="skill-card__badge skill-card__badge--main">
                        {skill.level}
                      </span>
                    )}
                  </div>
                  <p className="skill-card__summary">{skill.summary}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="skills__group" data-reveal>
            <div className="skills__group-head">
              <h3 className="skills__group-title">Basic Familiarity</h3>
              <span className="skills__group-tag">FOUNDATIONAL</span>
            </div>

            <div className="skills__grid skills__grid--basic">
              {SKILLS_DATA.basic.map((skill) => (
                <article key={skill.name} className="skill-card">
                  <div className="skill-card__top">
                    <h4 className="skill-card__name">{skill.name}</h4>
                    <span className="skill-card__badge">{skill.level}</span>
                  </div>
                  <p className="skill-card__summary">{skill.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
