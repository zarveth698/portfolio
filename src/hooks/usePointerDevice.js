import { useEffect, useState } from 'react';

const POINTER_QUERY = '(hover: hover) and (pointer: fine) and (min-width: 768px)';

export function usePointerDevice() {
  const [isFinePointer, setIsFinePointer] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia(POINTER_QUERY).matches;
  });

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mql = window.matchMedia(POINTER_QUERY);
    const onChange = (event) => setIsFinePointer(event.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return isFinePointer;
}
