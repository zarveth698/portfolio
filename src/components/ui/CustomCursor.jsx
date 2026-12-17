import { useEffect, useRef, useState } from 'react';
import { usePointerDevice } from '../../hooks/usePointerDevice.js';
import './CustomCursor.css';

export function CustomCursor({ reducedMotion }) {
  const isFinePointer = usePointerDevice();
  const enabled = isFinePointer && !reducedMotion;

  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [mode, setMode] = useState('default'); // 'default' | 'interactive' | 'project'
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('has-custom-cursor');
      return undefined;
    }

    document.body.classList.add('has-custom-cursor');

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { x: pos.x, y: pos.y };
    let rafId = null;

    const onMouseMove = (event) => {
      pos.x = event.clientX;
      pos.y = event.clientY;
      setVisible(true);

      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest('[data-cursor="project"]')) {
        setMode('project');
      } else if (target?.closest('a, button, [role="tab"]')) {
        setMode('interactive');
      } else {
        setMode('default');
      }
    };

    const onMouseLeave = () => setVisible(false);

    const tick = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.18;
      ringPos.y += (pos.y - ringPos.y) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      className={`custom-cursor ${visible ? 'is-visible' : ''} custom-cursor--${mode}`}
      aria-hidden="true"
    >
      <div ref={ringRef} className="custom-cursor__ring">
        {mode === 'project' && (
          <span className="custom-cursor__label">VIEW PROJECT</span>
        )}
      </div>
      <div ref={dotRef} className="custom-cursor__dot" />
    </div>
  );
}
