import { useState } from 'react';
import { CONTACT } from '../../data/portfolio.js';
import { soundManager } from '../../utils/sound.js';
import './ContactSection.css';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    soundManager.playClick();
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(CONTACT.email);
      } else {
        const helper = document.createElement('textarea');
        helper.value = CONTACT.email;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="section contact"
      aria-labelledby="contact-heading"
    >
      <div className="container container--wide">
        <div className="contact__panel" data-reveal>
          <div className="contact__intro">
            <span className="section-eyebrow">07 // CONTACT</span>
            <h2 id="contact-heading" className="section-title">
              Connect &amp;{' '}
              <span className="section-title__accent">Collaborate</span>
            </h2>
            <p className="contact__lead">
              Reach out directly via email or explore my profiles below.
            </p>

            <div className="contact__email-box">
              <a
                href={CONTACT.mailto}
                className="mech-btn mech-btn--primary"
                onClick={() => soundManager.playClick()}
              >
                <span>{CONTACT.email}</span>
                <span className="mech-btn__icon" aria-hidden="true">
                  ↗
                </span>
              </a>

              <button
                type="button"
                className="mech-btn contact__copy-btn"
                onClick={handleCopyEmail}
                aria-live="polite"
              >
                <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
              </button>
            </div>
          </div>

          <div className="contact__socials" aria-label="Social and developer profiles">
            {CONTACT.socials.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__social-card"
                onClick={() => soundManager.playClick()}
              >
                <div className="contact__social-meta">
                  <span className="contact__social-label">{social.label}</span>
                  <span className="contact__social-arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>
                <span className="contact__social-handle">{social.handle}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
