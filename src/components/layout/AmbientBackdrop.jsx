import { Suspense, lazy } from 'react';

const AmbientCanvas = lazy(() => import('./AmbientCanvas.jsx'));

export function AmbientBackdrop({ enable3D = false }) {
  return (
    <div className="ambient-backdrop" aria-hidden="true">
      <div className="ambient-grid" />
      <div className="ambient-orb ambient-orb--top" />
      <div className="ambient-orb ambient-orb--bottom" />
      {enable3D && (
        <Suspense fallback={null}>
          <AmbientCanvas />
        </Suspense>
      )}
      <div className="ambient-grain" />
    </div>
  );
}
