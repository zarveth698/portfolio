export function isWebGLAvailable() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export function getPerformanceTier() {
  if (typeof window === 'undefined') return 'low';
  const cores = navigator.hardwareConcurrency || 4;
  const isSmallScreen = window.innerWidth < 768;
  if (cores <= 2 || isSmallScreen) return 'low';
  return 'standard';
}
