import { useCallback, useMemo, useRef, useState } from 'react';
import { NAV_ITEMS } from './data/portfolio.js';
import { useActiveSection } from './hooks/useActiveSection.js';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion.js';
import { soundManager } from './utils/sound.js';
import { AmbientBackdrop } from './components/layout/AmbientBackdrop.jsx';
import { Navbar } from './components/navigation/Navbar.jsx';
import { Footer } from './components/layout/Footer.jsx';
import { IntroGate } from './components/intro/IntroGate.jsx';
import { CustomCursor } from './components/ui/CustomCursor.jsx';
import { usePortfolioMotion } from './components/motion/usePortfolioMotion.js';
import { HomeSection } from './sections/Home/HomeSection.jsx';
import { AboutSection } from './sections/About/AboutSection.jsx';
import { ExperienceSection } from './sections/Experience/ExperienceSection.jsx';
import { SkillsSection } from './sections/Skills/SkillsSection.jsx';
import { ProjectsSection } from './sections/Projects/ProjectsSection.jsx';
import { InterestsSection } from './sections/Interests/InterestsSection.jsx';
import { ContactSection } from './sections/Contact/ContactSection.jsx';

export function App() {
  const rootRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [introComplete, setIntroComplete] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  usePortfolioMotion({ rootRef, introComplete, reducedMotion });

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => soundManager.setEnabled(!prev));
  }, []);

  const handleNavigate = useCallback(
    (id) => {
      soundManager.playNav();
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
        window.history.replaceState(null, '', `#${id}`);
      }
    },
    [reducedMotion]
  );

  const handleEnterComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  return (
    <div ref={rootRef} className="zarveth-app">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <AmbientBackdrop enable3D={!reducedMotion} />
      <CustomCursor reducedMotion={reducedMotion} />

      <IntroGate
        reducedMotion={reducedMotion}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onEnterComplete={handleEnterComplete}
      />

      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
      />

      <main id="main-content" tabIndex={-1}>
        <HomeSection onNavigate={handleNavigate} />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <InterestsSection />
        <ContactSection />
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
