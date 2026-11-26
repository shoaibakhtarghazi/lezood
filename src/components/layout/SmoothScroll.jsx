'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { prefersReducedMotion } from '@/lib/env';
import { getLenis, setLenis } from '@/lib/scroll';

/**
 * Smooth scrolling (Lenis, driven by GSAP's ticker) and smooth same-page anchor links.
 * Renders nothing. Skipped entirely when the visitor prefers reduced motion.
 */
export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    let lenis = null;
    let tick = null;

    if (!prefersReducedMotion()) {
      lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      setLenis(lenis);
      lenis.on('scroll', ScrollTrigger.update);
      tick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // Same-page "#section" links: smooth scroll, offset for the floating nav, move focus too.
    const onAnchor = (event) => {
      const link = event.target.closest && event.target.closest('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute('href');
      let target = null;
      try {
        target = id === '#top' ? document.body : document.querySelector(id);
      } catch {
        return; // not a valid selector, let the browser handle it
      }
      if (!target) return;
      event.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: id === '#top' ? 0 : -24, duration: 1.3 });
      else target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      window.history.replaceState(null, '', id);
      const focusTarget = id === '#top' ? document.getElementById('main') : target;
      if (focusTarget) {
        focusTarget.setAttribute('tabindex', '-1');
        focusTarget.focus({ preventScroll: true });
      }
    };
    document.addEventListener('click', onAnchor);

    return () => {
      document.removeEventListener('click', onAnchor);
      if (lenis) {
        gsap.ticker.remove(tick);
        lenis.destroy();
        setLenis(null);
      }
    };
  }, []);

  // New page: start at the top (or at the #hash) and re-measure every scroll trigger.
  useEffect(() => {
    const lenis = getLenis();
    let target = null;
    try {
      target = window.location.hash ? document.querySelector(window.location.hash) : null;
    } catch {
      target = null;
    }
    if (lenis) {
      if (target) lenis.scrollTo(target, { offset: -24, immediate: true });
      else lenis.scrollTo(0, { immediate: true });
    }
    const timer = setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}
