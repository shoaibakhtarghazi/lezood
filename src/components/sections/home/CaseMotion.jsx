'use client';

import { gsap, useGSAP } from '@/lib/gsap';

/**
 * Desktop-only scroll motion for the work cards (renders nothing itself):
 *  - each card shrinks and dims as the next one stacks over it (the cards are position: sticky)
 *  - the screenshot inside each browser frame pans slowly while the card passes
 * gsap.matchMedia switches this off on small screens and under reduced motion, and undoes it
 * automatically when the page is left.
 */
export default function CaseMotion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
      const cases = gsap.utils.toArray('.case');

      cases.forEach((card, i) => {
        const next = cases[i + 1];
        if (!next) return;
        gsap.to(card, {
          scale: 0.94,
          ease: 'none',
          scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 104px', scrub: true },
        });
        gsap.to(card.children, {
          opacity: 0.35,
          ease: 'none',
          scrollTrigger: { trigger: next, start: 'top 70%', end: 'top 104px', scrub: true },
        });
      });

      cases.forEach((card) => {
        const image = card.querySelector('.case__media img');
        if (!image) return;
        gsap.fromTo(
          image,
          { yPercent: 0 },
          {
            yPercent: -14,
            ease: 'none',
            scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return null;
}
