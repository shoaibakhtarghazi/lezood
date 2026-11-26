'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { gsap } from '@/lib/gsap';
import { hasFinePointer, prefersReducedMotion } from '@/lib/env';

/**
 * Pointer niceties for mouse users, driven by data attributes (so pages can stay server components):
 *   [data-spot]     spotlight border follows the pointer
 *   [data-magnetic] the element leans toward the pointer
 *   [data-cursor]   a "Visit" chip follows the pointer
 * One set of listeners on the document handles every element, on every page.
 */
export default function PointerEffects() {
  const chipRef = useRef(null);
  const hideRef = useRef(null); // lets the effect below hide the chip from outside
  const pathname = usePathname();

  useEffect(() => {
    if (!hasFinePointer()) return;
    const motion = !prefersReducedMotion();
    const chip = chipRef.current;
    const magnets = new WeakMap(); // element -> its quickTo setters
    let chipOn = false;
    let lastX = -1;
    let lastY = -1;
    let pending = false;
    let chipX = null;
    let chipY = null;

    if (motion) {
      gsap.set(chip, { xPercent: -50, yPercent: -50 });
      chipX = gsap.quickTo(chip, 'x', { duration: 0.4, ease: 'power3' });
      chipY = gsap.quickTo(chip, 'y', { duration: 0.4, ease: 'power3' });
    }

    const showChip = () => {
      if (chipOn || !motion) return;
      chipOn = true;
      // overwrite: 'auto' cancels a still-running hide/show on scale + opacity only (not x/y),
      // otherwise a quick in-and-out leaves the older tween to finish and re-show the chip
      gsap.to(chip, { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(2)', overwrite: 'auto' });
    };
    const hideChip = () => {
      if (!chipOn) return;
      chipOn = false;
      gsap.to(chip, { scale: 0, opacity: 0, duration: 0.2, ease: 'power2.in', overwrite: 'auto' });
    };

    const onMove = (event) => {
      lastX = event.clientX;
      lastY = event.clientY;
      const target = event.target;
      if (!target.closest) return;

      const spot = target.closest('[data-spot]');
      if (spot) {
        const rect = spot.getBoundingClientRect();
        spot.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        spot.style.setProperty('--my', `${event.clientY - rect.top}px`);
      }
      if (!motion) return;

      if (chipOn) {
        // a missed "out" event (very fast movement) must never leave the chip behind
        if (!target.closest('[data-cursor]')) hideChip();
        chipX(lastX);
        chipY(lastY);
      }
      const magnet = target.closest('[data-magnetic]');
      if (magnet) {
        let set = magnets.get(magnet);
        if (!set) {
          set = {
            x: gsap.quickTo(magnet, 'x', { duration: 0.5, ease: 'power3' }),
            y: gsap.quickTo(magnet, 'y', { duration: 0.5, ease: 'power3' }),
          };
          magnets.set(magnet, set);
        }
        const rect = magnet.getBoundingClientRect();
        set.x((event.clientX - rect.left - rect.width / 2) * 0.2);
        set.y((event.clientY - rect.top - rect.height / 2) * 0.3);
      }
    };

    const onOver = (event) => {
      if (!motion || !event.target.closest) return;
      if (event.target.closest('[data-cursor]')) {
        chipX(event.clientX);
        chipY(event.clientY);
        showChip();
      }
    };

    const onOut = (event) => {
      if (!motion || !event.target.closest) return;
      const cursor = event.target.closest('[data-cursor]');
      if (cursor && !cursor.contains(event.relatedTarget)) hideChip();
      const magnet = event.target.closest('[data-magnetic]');
      if (magnet && !magnet.contains(event.relatedTarget)) {
        gsap.to(magnet, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, .4)' });
      }
    };

    // Content moves under a still pointer while scrolling and fires no "out" event,
    // so look at what is really under the pointer.
    const onScroll = () => {
      if (pending || !chipOn) return;
      pending = true;
      requestAnimationFrame(() => {
        pending = false;
        const element = lastX < 0 ? null : document.elementFromPoint(lastX, lastY);
        if (!element || !element.closest('[data-cursor]')) hideChip();
      });
    };

    hideRef.current = hideChip;
    const onLeaveWindow = () => hideChip();

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver);
    document.addEventListener('pointerout', onOut);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeaveWindow);
    window.addEventListener('blur', onLeaveWindow); // e.g. after a click opened a new tab

    return () => {
      hideRef.current = null;
      document.documentElement.removeEventListener('pointerleave', onLeaveWindow);
      window.removeEventListener('blur', onLeaveWindow);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerout', onOut);
      window.removeEventListener('scroll', onScroll);
      gsap.killTweensOf(chip);
    };
  }, []);

  useEffect(() => {
    if (hideRef.current) hideRef.current();
  }, [pathname]);

  return (
    <div className="cursor-chip" ref={chipRef} aria-hidden="true">
      Visit ↗
    </div>
  );
}