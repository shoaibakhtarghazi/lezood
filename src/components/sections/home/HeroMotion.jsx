'use client';

import { useEffect } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { prefersReducedMotion } from '@/lib/env';
import { hero } from '@/data/hero';

/**
 * All the motion of the hero (renders nothing itself):
 *  - the headline words rise, the other lines fade up (the start state is in hero-intro.css)
 *  - the 3D stack (three.js, loaded with a dynamic import) builds itself, and scrolling away
 *    pulls its layers together
 *  - hovering a layer highlights its label
 *  - the floating feed narrates what the stack is doing
 * Under reduced motion the page shows its finished state and the stack is a still frame.
 * Without WebGL a flat fallback is shown instead (the `no-webgl` class on <html>).
 */
export default function HeroMotion() {
  useEffect(() => {
    const reduced = prefersReducedMotion();
    const section = document.querySelector('.hero');
    if (!section) return;
    const ctx = gsap.context(() => {}, section);
    let stack = null;
    let cancelled = false;

    /* ── entrance ── */
    if (!reduced) {
      ctx.add(() => {
        const words = gsap.utils.toArray('.hero .w > *');
        const others = gsap.utils.toArray('.hero [data-in]');
        // take over from the CSS start state, then play
       gsap.set(words, { y: 0, yPercent: 110 });
        gsap
          .timeline({ defaults: { ease: 'expo.out' }, delay: 0.15 })
          .to(words, { yPercent: 0, duration: 1.1, stagger: 0.045 }, 0)
          .fromTo(others, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.08 }, 0.3);
      });
    }

    /* ── 3D stack ── */
    const canvas = document.getElementById('hero-stack');
    const tags = Array.from(document.querySelectorAll('.stage__labels .tag'));
    import('@/three/stack').then(({ createStack }) => {
      if (cancelled) return;
      stack = createStack(canvas, {
        labels: tags,
        onHover: (index) => tags.forEach((tag, k) => tag.classList.toggle('is-on', k === index)),
      });
      if (!stack) {
        document.documentElement.classList.add('no-webgl');
        return;
      }
      if (reduced) {
        stack.set('explode', 0.6);
        return;
      }
      ctx.add(() => {
        // the stack builds itself: idea → blueprint → solid → live
        stack.set('build', 1);
        gsap.to(stack.state, {
          build: 3,
          duration: 2.6,
          delay: 0.2,
          ease: 'power2.inOut',
          onUpdate: stack.render,
        });
        // scrolling away assembles the layers: "engineered"
        gsap.to(stack.state, {
          explode: 0.15,
          ease: 'none',
          onUpdate: stack.render,
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
        });
      });
    });

    /* ── floating feed ── */
    const box = document.querySelector('.float__feed');
    const original = box && box.firstElementChild;
    let feedTimer = null;
    if (box && original && !reduced) {
      let i = 0;
      feedTimer = setInterval(() => {
        if (document.hidden || box.getBoundingClientRect().bottom < 0) return;
        i = (i + 1) % hero.feed.length;
        const old = box.lastElementChild;
        const next = document.createElement('span');
        next.textContent = hero.feed[i];
        box.appendChild(next);
        gsap.fromTo(next, { yPercent: 110 }, { yPercent: 0, duration: 0.6, ease: 'expo.out' });
        gsap.to(old, {
          yPercent: -110,
          duration: 0.45,
          ease: 'expo.in',
          onComplete: () => old.remove(),
        });
      }, 2600);
    }

    return () => {
      cancelled = true;
      clearInterval(feedTimer);
      if (box && original) box.replaceChildren(original); // put the feed back as the server rendered it
      ctx.revert();
      ScrollTrigger.refresh();
      if (stack) stack.dispose();
    };
  }, []);

  return null;
}
