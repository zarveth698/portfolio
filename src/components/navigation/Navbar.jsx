import { useEffect, useRef, useState } from 'react';
import { NAV_ITEMS } from '../../data/portfolio.js';
import { ZarvethLogo } from '../ui/ZarvethLogo.jsx';
import './Navbar.css';

export function Navbar({
  activeSection,
  onNavigate,
  soundEnabled,
  onToggleSound,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef(null);
  const firstMobileLinkRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    const focusTimer = setTimeout(() => {
      firstMobileLinkRef.current?.focus();
    }, 60);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      clearTimeout(focusTimer);
    };
  }, [mobileOpen]);

  const handleLinkClick = (event, id) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
        <div className="container container--wide site-header__inner">
          <a
            href="#home"
            className="site-header__brand"
            aria-label="ZARVETH — Return to Home"
            onClick={(e) => handleLinkClick(e, 'home')}
          >
            <ZarvethLogo variant="navbar" />
          </a>

          <nav className="site-nav" aria-label="Primary navigation">
            <ul className="site-nav__list">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`site-nav__link ${isActive ? 'is-active' : ''}`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={(e) => handleLinkClick(e, item.id)}
                    >
                      <span className="site-nav__index" aria-hidden="true">
                        {item.index}
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="site-header__actions">
            <button
              type="button"
              className={`sound-toggle ${soundEnabled ? 'is-on' : ''}`}
              onClick={onToggleSound}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? 'Disable UI sound effects' : 'Enable UI sound effects'}
              title={soundEnabled ? 'Sound effects: On' : 'Sound effects: Off'}
            >
              <span className="sound-toggle__bars" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span className="sound-toggle__label">
                {soundEnabled ? 'SFX ON' : 'SFX OFF'}
              </span>
            </button>

            <button
              ref={toggleBtnRef}
              type="button"
              className={`menu-toggle ${mobileOpen ? 'is-open' : ''}`}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <span className="menu-toggle__text">
                {mobileOpen ? 'CLOSE' : 'MENU'}
              </span>
              <span className="menu-toggle__lines" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation-drawer"
        className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <div
          className="mobile-drawer__backdrop"
          onClick={() => setMobileOpen(false)}
        />
        <nav
          className="mobile-drawer__panel"
          aria-label="Mobile navigation"
        >
          <div className="mobile-drawer__header">
            <span className="mobile-drawer__title">NAVIGATION // ZARVETH</span>
            <button
              type="button"
              className="mobile-drawer__close"
              onClick={() => {
                setMobileOpen(false);
                toggleBtnRef.current?.focus();
              }}
              aria-label="Close navigation menu"
            >
              ESC ✕
            </button>
          </div>

          <ul className="mobile-drawer__list">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    ref={idx === 0 ? firstMobileLinkRef : undefined}
                    href={`#${item.id}`}
                    tabIndex={mobileOpen ? 0 : -1}
                    className={`mobile-drawer__link ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => handleLinkClick(e, item.id)}
                  >
                    <span className="mobile-drawer__index">{item.index}</span>
                    <span className="mobile-drawer__label">{item.label}</span>
                    <span className="mobile-drawer__arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </>
  );
}
