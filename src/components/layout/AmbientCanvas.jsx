import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { getPerformanceTier, isWebGLAvailable } from '../../utils/webgl.js';

export default function AmbientCanvas() {
  const hostRef = useRef(null);

  useEffect(() => {
    const container = hostRef.current;
    if (!container || !isWebGLAvailable()) return undefined;

    const tier = getPerformanceTier();
    let renderer;
    let scene;
    let camera;
    let wireGeo;
    let wireMat;
    let particleGeo;
    let particleMat;
    let rafId = null;

    try {
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(
        48,
        window.innerWidth / window.innerHeight,
        0.1,
        100
      );
      camera.position.z = 9;

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: tier === 'standard',
        powerPreference: 'low-power',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, tier === 'low' ? 1 : 1.5));
      renderer.setSize(window.innerWidth, window.innerHeight);
      container.appendChild(renderer.domElement);

      // Subtle architectural wireframe core
      const basePoly = new THREE.IcosahedronGeometry(2.35, 1);
      wireGeo = new THREE.WireframeGeometry(basePoly);
      basePoly.dispose();

      wireMat = new THREE.LineBasicMaterial({
        color: 0x9f67ff,
        transparent: true,
        opacity: 0.14,
      });

      const wireMesh = new THREE.LineSegments(wireGeo, wireMat);
      wireMesh.position.set(2.4, 0.2, -1.5);
      scene.add(wireMesh);

      // Controlled floating particles
      const count = tier === 'low' ? 28 : 60;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i += 1) {
        positions[i * 3] = (Math.random() - 0.5) * 16;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
      }

      particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      particleMat = new THREE.PointsMaterial({
        color: 0xc4b5fd,
        size: 0.045,
        transparent: true,
        opacity: 0.42,
      });

      const points = new THREE.Points(particleGeo, particleMat);
      scene.add(points);

      const pointer = { x: 0, y: 0 };
      const onPointerMove = (e) => {
        pointer.x = (e.clientX / window.innerWidth - 0.5) * 0.4;
        pointer.y = (e.clientY / window.innerHeight - 0.5) * 0.4;
      };

      const onResize = () => {
        if (!renderer || !camera) return;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      let paused = document.hidden;
      const onVisibility = () => {
        paused = document.hidden;
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('resize', onResize);
      document.addEventListener('visibilitychange', onVisibility);

      const clock = new THREE.Clock();

      const animate = () => {
        rafId = requestAnimationFrame(animate);
        if (paused) return;

        const elapsed = clock.getElapsedTime();
        wireMesh.rotation.x = elapsed * 0.07 + pointer.y * 0.35;
        wireMesh.rotation.y = elapsed * 0.1 + pointer.x * 0.35;
        points.rotation.y = elapsed * 0.025;
        points.rotation.x = -pointer.y * 0.15;

        renderer.render(scene, camera);
      };

      animate();

      return () => {
        if (rafId !== null) cancelAnimationFrame(rafId);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        document.removeEventListener('visibilitychange', onVisibility);
        wireGeo?.dispose();
        wireMat?.dispose();
        particleGeo?.dispose();
        particleMat?.dispose();
        renderer?.dispose();
        if (renderer?.domElement && renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      return undefined;
    }
  }, []);

  return (
    <div
      ref={hostRef}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 'var(--z-3d)',
        pointerEvents: 'none',
      }}
    />
  );
}
