'use client';

import { usePathname } from 'next/navigation';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { prefersReducedMotion } from '@/lib/env';

// After revealing, the attribute is removed (so the CSS hiding rule stops matching) and the
// inline styles are cleared, which leaves CSS hover transforms working.
const finish = (element) => {
  element.removeAttribute('data-reveal');
  gsap.set(element, { clearProps: 'transform,opacity' });
};

/**
 * Fade-and-rise reveal for every [data-reveal] element on the page. Runs again on each route.
 * The elements are hidden by CSS (`.js-motion [data-reveal]`), which an inline script in the
 * layout switches on before the first paint, so there is no flash of unhidden content.
 */
export default function RevealOnScroll() {
  const pathname = usePathname();

  useGSAP(
    () => {
      document.documentElement.dataset.revealReady = '1'; // tells the layout's safety timer we are alive
      if (prefersReducedMotion()) return;

      const elements = gsap.utils.toArray('[data-reveal]');
      if (!elements.length) return;

      const show = (batch) =>
        gsap.fromTo(
          batch,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.08,
            ease: 'expo.out',
            onComplete: () => batch.forEach(finish),
          }
        );

      ScrollTrigger.batch(elements, { start: 'top 90%', once: true, onEnter: show });

      // Safety net: nothing that is already on screen may stay hidden.
      const timer = setTimeout(() => {
        elements.forEach((element) => {
          const hidden =
            element.hasAttribute('data-reveal') && +getComputedStyle(element).opacity < 0.05;
          if (hidden && element.getBoundingClientRect().top < window.innerHeight) show([element]);
        });
      }, 2500);
      return () => clearTimeout(timer);
    },
    { dependencies: [pathname], revertOnUpdate: true }
  );

  return null;
}