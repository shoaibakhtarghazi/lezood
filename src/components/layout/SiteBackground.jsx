'use client';

import { useEffect, useRef } from 'react';

/**
 * Ambient neural-network background (three.js, fixed behind everything).
 * three.js is loaded with a dynamic import, so it never blocks the first paint.
 */
export default function SiteBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    let background = null;

    import('@/three/network').then(({ createNetwork }) => {
      if (cancelled) return;
      background = createNetwork(canvasRef.current);
    });

    return () => {
      cancelled = true;
      if (background) background.dispose();
    };
  }, []);

  return <canvas className="bgfx" aria-hidden="true" ref={canvasRef} />;
}
