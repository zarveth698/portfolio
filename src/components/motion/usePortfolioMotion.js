import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function usePortfolioMotion({ rootRef, introComplete, reducedMotion }) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion || !introComplete) return undefined;

    const ctx = gsap.context(() => {
      // Hero entrance sequence
      const heroItems = gsap.utils.toArray('[data-hero-reveal]');
      if (heroItems.length) {
        gsap.fromTo(
          heroItems,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }

      const portrait = root.querySelector('[data-hero-portrait]');
      if (portrait) {
        gsap.fromTo(
          portrait,
          { y: 28, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.85,
            delay: 0.14,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }

      // Section scroll-triggered reveals
      const revealBlocks = gsap.utils.toArray('[data-reveal]');
      revealBlocks.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.68,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      // Desktop-only restrained parallax
      const mm = gsap.matchMedia();
      mm.add('(min-width: 920px)', () => {
        const watermark = root.querySelector('.hero__watermark');
        if (watermark) {
          gsap.to(watermark, {
            yPercent: 18,
            ease: 'none',
            scrollTrigger: {
              trigger: '#home',
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      });

      ScrollTrigger.refresh();
    }, root);

    return () => ctx.revert();
  }, [rootRef, introComplete, reducedMotion]);
}
