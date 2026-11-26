'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';

/** Thin reading-progress bar at the top of the page. */
export default function ScrollProgress() {
  const barRef = useRef(null);

  useGSAP(() => {
    gsap.to(barRef.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
    });
  });

  return (
    <div className="progress" aria-hidden="true">
      <span ref={barRef} />
    </div>
  );
}
