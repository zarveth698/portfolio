import { useRef, useState } from 'react';
import { PROJECTS } from '../../data/portfolio.js';
import { soundManager } from '../../utils/sound.js';
import './ProjectsSection.css';

export function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imgErrors, setImgErrors] = useState({});
  const touchStartX = useRef(null);

  const activeProject = PROJECTS[activeIndex];

  const selectProject = (index) => {
    const next = (index + PROJECTS.length) % PROJECTS.length;
    if (next !== activeIndex) {
      soundManager.playClick();
      setActiveIndex(next);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      selectProject(activeIndex + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      selectProject(activeIndex - 1);
    }
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 48) {
      selectProject(delta < 0 ? activeIndex + 1 : activeIndex - 1);
    }
  };

  return (
    <section
      id="projects"
      className="section projects"
      aria-labelledby="projects-heading"
    >
      <div className="container container--wide">
        <div className="projects__header" data-reveal>
          <div>
            <span className="section-eyebrow">05 // PROJECTS SHOWCASE</span>
            <h2 id="projects-heading" className="section-title">
              Selected{' '}
              <span className="section-title__accent">Games &amp; Builds</span>
            </h2>
          </div>

          <div className="projects__controls" aria-label="Project slide navigation">
            <span className="projects__counter" aria-live="polite">
              {activeProject.index} / 0{PROJECTS.length}
            </span>
            <button
              type="button"
              className="projects__arrow-btn"
              onClick={() => selectProject(activeIndex - 1)}
              aria-label="Previous project"
            >
              ←
            </button>
            <button
              type="button"
              className="projects__arrow-btn"
              onClick={() => selectProject(activeIndex + 1)}
              aria-label="Next project"
            >
              →
            </button>
          </div>
        </div>

        {/* Project Selector Tabs */}
        <div
          className="projects__tabs"
          role="tablist"
          aria-label="Select a project to inspect"
          onKeyDown={handleKeyDown}
        >
          {PROJECTS.map((project, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                id={`tab-${project.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${project.id}`}
                className={`projects__tab ${isSelected ? 'is-active' : ''}`}
                onClick={() => selectProject(idx)}
              >
                <span className="projects__tab-num">{project.index}</span>
                <span className="projects__tab-name">{project.title}</span>
                <span className="projects__tab-type">{project.type}</span>
              </button>
            );
          })}
        </div>

        {/* Full-Screen Cinematic Showcase Stage */}
        <article
          key={activeProject.id}
          id={`panel-${activeProject.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeProject.id}`}
          className="projects__stage"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="projects__visual-pane">
            <div
              className={`projects__frame projects__frame--${activeProject.aspect}`}
              data-cursor={activeProject.liveUrl ? 'project' : undefined}
            >
              <div className="projects__frame-bar" aria-hidden="true">
                <span className="projects__frame-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="projects__frame-title">
                  {activeProject.title.toUpperCase()} // {activeProject.type.toUpperCase()}
                </span>
              </div>

              {activeProject.liveUrl ? (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="projects__media-link"
                  aria-label={`Play ${activeProject.title} in a new tab`}
                  data-cursor="project"
                  onClick={() => soundManager.playClick()}
                >
                  <ProjectMedia
                    project={activeProject}
                    hasError={Boolean(imgErrors[activeProject.id])}
                    onError={() =>
                      setImgErrors((prev) => ({ ...prev, [activeProject.id]: true }))
                    }
                  />
                </a>
              ) : (
                <div className="projects__media-static">
                  <ProjectMedia
                    project={activeProject}
                    hasError={Boolean(imgErrors[activeProject.id])}
                    onError={() =>
                      setImgErrors((prev) => ({ ...prev, [activeProject.id]: true }))
                    }
                  />
                </div>
              )}
            </div>
          </div>

          <div className="projects__info-pane">
            <div className="projects__badges">
              <span className="projects__badge projects__badge--type">
                {activeProject.type}
              </span>
              <span
                className={`projects__badge ${
                  activeProject.isExperimental ? 'projects__badge--experimental' : ''
                }`}
              >
                {activeProject.technology}
              </span>
            </div>

            <h3 className="projects__title">{activeProject.title}</h3>

            <p className="projects__description">{activeProject.description}</p>

            {activeProject.isExperimental && (
              <p className="projects__transparency-note">
                Built as a vibe-coded / AI-assisted experimental puzzle concept rather than
                independently coded from scratch.
              </p>
            )}

            <div className="projects__cta-row">
              {activeProject.liveUrl ? (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mech-btn mech-btn--primary"
                  data-cursor="project"
                  onClick={() => soundManager.playClick()}
                >
                  <span>{activeProject.ctaLabel}</span>
                  <span className="mech-btn__icon" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ) : (
                <span className="projects__no-url-note">
                  Showcase Preview Only · Live Play Link Not Supplied
                </span>
              )}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

function ProjectMedia({ project, hasError, onError }) {
  if (hasError) {
    return (
      <div className="projects__media-fallback">
        <span>{project.title}</span>
        <small>Preview image unavailable</small>
      </div>
    );
  }

  return (
    <div
      className="projects__aspect-box"
      style={{
        aspectRatio: `${project.screenshot.width} / ${project.screenshot.height}`,
      }}
    >
      <img
        src={project.screenshot.src}
        width={project.screenshot.width}
        height={project.screenshot.height}
        alt={project.screenshot.alt}
        className="projects__screenshot"
        loading="lazy"
        decoding="async"
        onError={onError}
      />
    </div>
  );
}
