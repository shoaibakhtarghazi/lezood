'use client';

import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { prefersReducedMotion } from '@/lib/env';

/**
 * Counts each [data-count] number up from 0 the first time it scrolls into view.
 * The markup already holds the final number, so with reduced motion (or no JavaScript)
 * nothing happens and the final number simply stays. Renders nothing itself.
 */
export default function StatCounters() {
  useGSAP(() => {
    if (prefersReducedMotion()) return;

    gsap.utils.toArray('[data-count]').forEach((element) => {
      const end = parseFloat(element.dataset.count);
      const decimals = Number(element.dataset.dec || 0);
      const suffix = element.dataset.suffix || '';
      const counter = { v: 0 };

      ScrollTrigger.create({
        trigger: element,
        start: 'top 90%',
        once: true,
        onEnter: () =>
          gsap.to(counter, {
            v: end,
            duration: 1.8,
            ease: 'expo.out',
            onUpdate: () => (element.textContent = counter.v.toFixed(decimals) + suffix),
          }),
      });
    });
  }, []);

  return null;
}
