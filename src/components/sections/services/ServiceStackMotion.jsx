'use client';

import { gsap, useGSAP } from '@/lib/gsap';

/**
 * Desktop scroll motion for the service cards, same as "Shipped, live and earning" on the home
 * page (renders nothing itself): the cards are position: sticky, so each one stacks over the
 * previous; the previous one shrinks and dims while the next slides in.
 * gsap.matchMedia switches this off on small screens and under reduced motion (the CSS only
 * makes the cards sticky under the same conditions), and undoes it when the page is left.
 */
export default function ServiceStackMotion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
      const cards = gsap.utils.toArray('.sv-block');

      cards.forEach((card, i) => {
        const next = cards[i + 1];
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
    });

    return () => mm.revert();
  }, []);

  return null;
}
