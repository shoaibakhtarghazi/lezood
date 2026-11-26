'use client';

import { gsap, useGSAP } from '@/lib/gsap';
import { prefersReducedMotion } from '@/lib/env';

const RING_LENGTH = 119.4; // circumference of the r=19 ring circle (matches the CSS dasharray)

// Runs `onIn` when the element is mostly on screen and `onOut` when it leaves.
function whenVisible(element, onIn, onOut) {
  const observer = new IntersectionObserver(
    ([entry]) => (entry.isIntersecting ? onIn() : onOut && onOut()),
    { threshold: 0.35 }
  );
  observer.observe(element);
  return () => observer.disconnect();
}

/**
 * Brings the four mini UIs in the service cards to life (the original design used Anime.js,
 * this is the same motion in GSAP). Each one only runs while on screen. Under reduced motion
 * everything shows its finished state and nothing moves. Renders nothing itself.
 */
export default function BentoMotion() {
  useGSAP(() => {
    const root = document.querySelector('.bento');
    if (!root) return;
    const reduced = prefersReducedMotion();
    const cleanups = [];
    const $ = (selector) => root.querySelector(selector);
    const $$ = (selector) => Array.from(root.querySelectorAll(selector));

    // AI card: the agent works through its steps, then starts over.
    const steps = $$('.chat__steps li');
    if (steps.length) {
      if (reduced) {
        steps.forEach((step) => step.classList.add('is-done'));
      } else {
        const tl = gsap.timeline({ repeat: -1, paused: true });
        tl.call(() => steps.forEach((s) => s.classList.remove('is-done', 'is-busy')), [], 0.05);
        steps.forEach((step, i) => {
          tl.call(() => step.classList.add('is-busy'), [], 0.5 + i * 0.75);
          tl.call(
            () => {
              step.classList.remove('is-busy');
              step.classList.add('is-done');
            },
            [],
            0.5 + (i + 1) * 0.75
          );
        });
        tl.to({}, { duration: 1.8 }, 0.5 + steps.length * 0.75);
        cleanups.push(
          whenVisible(
            $('.mock--chat'),
            () => tl.play(),
            () => tl.pause()
          ),
          () => tl.kill()
        );
      }
    }

    // Custom software card: rows flash and an order flips between Review and Paid.
    const rows = $$('.mock--table .tr:not(.th)');
    if (rows.length > 1 && !reduced) {
      const pill = rows[1].querySelector('.pill');
      let timer = null;
      let n = 0;
      const stop = () => {
        clearInterval(timer);
        timer = null;
      };
      cleanups.push(
        whenVisible(
          $('.mock--table'),
          () => {
            if (timer) return;
            timer = setInterval(() => {
              n += 1;
              const row = rows[n % rows.length];
              row.classList.add('is-flash');
              setTimeout(() => row.classList.remove('is-flash'), 700);
              if (n % 3 === 1) {
                const paid = pill.classList.toggle('pill--ok');
                pill.textContent = paid ? 'Paid' : 'Review';
              }
            }, 1300);
          },
          stop
        ),
        stop
      );
    }

    // Product card: commit -> test -> build -> deploy.
    const bar = $('.pipe__bar');
    const pipeSteps = $$('.pipe__steps li');
    if (bar) {
      if (reduced) {
        gsap.set(bar, { scaleX: 1 });
        pipeSteps.forEach((step) => step.classList.add('is-done'));
      } else {
        const state = { p: 0 };
        const mark = () =>
          pipeSteps.forEach((step, i) =>
            step.classList.toggle('is-done', state.p * 100 >= (i / (pipeSteps.length - 1)) * 100 - 1)
          );
        const tl = gsap.timeline({ repeat: -1, paused: true, defaults: { ease: 'sine.inOut' } });
        tl.call(
          () => {
            state.p = 0;
            mark();
            gsap.set(bar, { scaleX: 0, opacity: 1 });
          },
          [],
          0.05
        )
          .to(bar, { scaleX: 1, duration: 2.6 }, 0.4)
          .to(state, { p: 1, duration: 2.6, onUpdate: mark }, 0.4)
          .to(bar, { opacity: 0, duration: 0.35 }, 4.6)
          .to({}, { duration: 0.3 }, 4.95);
        cleanups.push(
          whenVisible(
            $('.mock--pipe'),
            () => tl.play(),
            () => tl.pause()
          ),
          () => tl.kill()
        );
      }
    }

    // Web card: the score rings fill once, with the numbers counting up.
    const rings = $$('.ring');
    if (rings.length) {
      const fill = (ring, animate) => {
        const score = Number(ring.dataset.score);
        const circle = ring.querySelector('.ring__v');
        const label = ring.querySelector('b');
        const target = RING_LENGTH * (1 - score / 100);
        if (!animate) {
          circle.style.strokeDashoffset = target;
          return;
        }
        const counter = { v: 0 };
        gsap.fromTo(
          circle,
          { strokeDashoffset: RING_LENGTH },
          { strokeDashoffset: target, duration: 1.6, ease: 'expo.out' }
        );
        gsap.to(counter, {
          v: score,
          duration: 1.6,
          ease: 'expo.out',
          onUpdate: () => (label.textContent = Math.round(counter.v)),
        });
      };
      if (reduced) {
        rings.forEach((ring) => fill(ring, false));
      } else {
        let done = false;
        cleanups.push(
          whenVisible($('.mock--scores'), () => {
            if (done) return;
            done = true;
            rings.forEach((ring) => fill(ring, true));
          })
        );
      }
    }

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return null;
}
