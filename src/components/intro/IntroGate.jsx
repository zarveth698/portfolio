import { useEffect, useRef, useState } from 'react';
import { IDENTITY } from '../../data/portfolio.js';
import { soundManager } from '../../utils/sound.js';
import { ZarvethLogo } from '../ui/ZarvethLogo.jsx';
import './IntroGate.css';

const SESSION_KEY = 'zarveth_portfolio_entered';

export function IntroGate({
  reducedMotion,
  soundEnabled,
  onToggleSound,
  onEnterComplete,
}) {
  const [alreadyEntered] = useState(() => {
    try {
      if (typeof window === 'undefined') return false;
      if (window.location.hash && window.location.hash !== '#home') return true;
      return window.sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });

  const [progress, setProgress] = useState(alreadyEntered ? 100 : 12);
  const [statusLabel, setStatusLabel] = useState('INITIALIZING INTERFACE');
  const [stage, setStage] = useState(alreadyEntered ? 'done' : 'loading');
  const enterBtnRef = useRef(null);

  useEffect(() => {
    if (alreadyEntered) {
      onEnterComplete?.();
      return undefined;
    }

    let cancelled = false;
    let completedChecks = 0;
    const totalChecks = 3;

    const advance = (label) => {
      if (cancelled) return;
      completedChecks += 1;
      const pct = Math.min(100, Math.round((completedChecks / totalChecks) * 100));
      setProgress((prev) => Math.max(prev, pct));
      setStatusLabel(label);

      if (completedChecks >= totalChecks) {
        setTimeout(() => {
          if (!cancelled) {
            setStage('ready');
          }
        }, reducedMotion ? 40 : 220);
      }
    };

    // 1. Document readiness
    if (document.readyState === 'complete' || document.readyState === 'interactive') {
      advance('CORE SHELL READY');
    } else {
      const onReady = () => advance('CORE SHELL READY');
      window.addEventListener('DOMContentLoaded', onReady, { once: true });
    }

    // 2. Web fonts readiness (bounded by timeout fallback)
    const fontTimeout = setTimeout(() => advance('TYPOGRAPHY SYNCED'), 2200);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready
        .then(() => {
          clearTimeout(fontTimeout);
          advance('TYPOGRAPHY SYNCED');
        })
        .catch(() => {
          clearTimeout(fontTimeout);
          advance('TYPOGRAPHY SYNCED');
        });
    } else {
      clearTimeout(fontTimeout);
      advance('TYPOGRAPHY SYNCED');
    }

    // 3. Critical hero portrait preload (non-blocking fallback on error/timeout)
    const imgTimeout = setTimeout(() => advance('SYSTEMS ONLINE'), 3000);
    const img = new Image();
    img.src = IDENTITY.media.portrait.src;
    const finishImg = () => {
      clearTimeout(imgTimeout);
      advance('SYSTEMS ONLINE');
    };
    if (img.complete) {
      finishImg();
    } else {
      img.onload = finishImg;
      img.onerror = finishImg;
    }

    return () => {
      cancelled = true;
      clearTimeout(fontTimeout);
      clearTimeout(imgTimeout);
    };
  }, [alreadyEntered, onEnterComplete, reducedMotion]);

  useEffect(() => {
    if (stage === 'ready') {
      enterBtnRef.current?.focus();
    }
  }, [stage]);

  useEffect(() => {
    if (stage === 'loading' || stage === 'ready' || stage === 'exiting') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [stage]);

  const handleEnter = () => {
    if (stage !== 'ready') return;
    soundManager.playEnter();
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage errors
    }

    if (reducedMotion) {
      setStage('done');
      onEnterComplete?.();
      return;
    }

    setStage('exiting');
    onEnterComplete?.();
    setTimeout(() => {
      setStage('done');
    }, 520);
  };

  if (stage === 'done') return null;

  return (
    <div
      className={`intro-gate intro-gate--${stage}`}
      role="dialog"
      aria-modal="true"
      aria-label="ZARVETH portfolio introduction"
    >
      <div className="intro-gate__grid" aria-hidden="true" />
      <div className="intro-gate__scanline" aria-hidden="true" />

      <div className="intro-gate__center">
        <div className="intro-gate__meta">
          <span>PORTFOLIO SYSTEM // {IDENTITY.brand}</span>
          <span>{progress}%</span>
        </div>

        <div className="intro-gate__logo-wrap">
          <ZarvethLogo variant="intro" />
        </div>

        <p className="intro-gate__owner">{IDENTITY.fullName}</p>

        {stage === 'loading' ? (
          <div className="intro-gate__loader" aria-live="polite">
            <div className="intro-gate__bar-track">
              <div
                className="intro-gate__bar-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="intro-gate__status">{statusLabel}</span>
          </div>
        ) : (
          <div className="intro-gate__ready">
            <p className="intro-gate__tagline">{IDENTITY.tagline}</p>

            <div className="intro-gate__actions">
              <button
                ref={enterBtnRef}
                type="button"
                className="mech-btn mech-btn--primary intro-gate__enter-btn"
                onClick={handleEnter}
              >
                <span>Enter Portfolio</span>
                <span className="mech-btn__icon" aria-hidden="true">
                  →
                </span>
              </button>

              <button
                type="button"
                className="intro-gate__sfx-btn"
                onClick={onToggleSound}
                aria-pressed={soundEnabled}
              >
                {soundEnabled ? 'SFX: ON' : 'SFX: OFF'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
