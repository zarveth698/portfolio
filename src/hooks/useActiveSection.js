import { useEffect, useState } from 'react';

/**
 * Tracks the currently active section ID based on viewport intersection
 * and scroll position fallback (for top/bottom bounds).
 */
export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] || 'home');

  useEffect(() => {
    if (!sectionIds.length) return undefined;

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return undefined;

    const updateActiveOnScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;

      if (scrollY < 80) {
        setActiveId(sectionIds[0]);
        return;
      }

      if (scrollY + winHeight >= docHeight - 40) {
        setActiveId(sectionIds[sectionIds.length - 1]);
        return;
      }

      const probeY = winHeight * 0.34;
      let current = sectionIds[0];

      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY * 0.5) {
          current = el.id;
        }
      }

      setActiveId(current);
    };

    updateActiveOnScroll();
    window.addEventListener('scroll', updateActiveOnScroll, { passive: true });
    window.addEventListener('resize', updateActiveOnScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateActiveOnScroll);
      window.removeEventListener('resize', updateActiveOnScroll);
    };
  }, [sectionIds]);

  return activeId;
}
