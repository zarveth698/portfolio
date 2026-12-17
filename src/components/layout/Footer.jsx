import { useEffect, useRef } from 'react';
import { CONTACT, IDENTITY, NAV_ITEMS } from '../../data/portfolio.js';
import { ZarvethLogo } from '../ui/ZarvethLogo.jsx';
import './Footer.css';

export function Footer({ onNavigate }) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <ZarvethLogo variant="footer" />
          <p className="site-footer__tagline">{IDENTITY.tagline}</p>
        </div>

        <nav className="site-footer__nav" aria-label="Footer sections">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="site-footer__link"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate(item.id);
                }
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-footer__profiles">
          <a href={CONTACT.mailto} className="site-footer__profile-link">
            {CONTACT.email}
          </a>
          {CONTACT.socials.map((social) => (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__profile-link"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>

      <div className="container site-footer__bottom">
        <span>
          © {year} {IDENTITY.fullName} — {IDENTITY.brand}
        </span>
        <span className="site-footer__note">Built with React, Vite, GSAP &amp; Three.js</span>
      </div>
    </footer>
  );
}

// Keep unused ref import free
void useEffect;
void useRef;
