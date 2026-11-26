'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { prefersReducedMotion } from '@/lib/env';
import LogoMark from '@/components/ui/LogoMark';
import { demos } from '@/data/process';

// The four live demos in the Process window (the original design used Anime.js, this is GSAP).
// Each gets `active`: true only while its stage is selected AND the window is on screen.
// When it turns true the demo plays from the start; when it turns false everything is cleaned up.
// Under reduced motion every demo shows its finished state and nothing moves.

const pad = (n) => String(n).padStart(2, '0');

function createTimers() {
  const ids = [];
  return {
    later: (fn, ms) => ids.push(setTimeout(fn, ms)),
    every: (fn, ms) => ids.push(setInterval(fn, ms)),
    clear: () =>
      ids.forEach((id) => {
        clearTimeout(id);
        clearInterval(id);
      }),
  };
}

/* 01 — a live call: waveform, timer, agenda ticking off */
export function CallDemo({ active }) {
  const ref = useRef(null);
  const { agenda, bars: barCount } = demos.call;

  useGSAP(
    () => {
      const root = ref.current;
      const ticks = Array.from(root.querySelectorAll('.call__agenda li'));
      const bars = Array.from(root.querySelectorAll('.call__wave i'));
      const tiles = Array.from(root.querySelectorAll('.call__tile'));
      const time = root.querySelector('.call__time');

      if (prefersReducedMotion()) {
        ticks.forEach((tick) => tick.classList.add('is-done'));
        time.textContent = '30:00';
        bars.forEach((bar, i) => (bar.style.transform = `scaleY(${0.25 + 0.6 * Math.abs(Math.sin(i))})`));
        return;
      }
      if (!active) return;

      ticks.forEach((tick) => tick.classList.remove('is-done'));
      time.textContent = '00:00';
      const timers = createTimers();

      bars.forEach((bar) => (bar.style.transition = 'transform .16s ease'));
      timers.every(
        () =>
          bars.forEach((bar, i) => {
            const peak = 0.35 + 0.5 * Math.sin((i / bars.length) * Math.PI);
            bar.style.transform = `scaleY(${0.12 + Math.random() * peak})`;
          }),
        140
      );

      let speaker = 1;
      timers.every(() => {
        speaker = 1 - speaker;
        tiles.forEach((tile, i) => tile.classList.toggle('is-speaking', i === speaker));
      }, 2200);

      const clock = { s: 0 };
      gsap.to(clock, {
        s: 1800,
        duration: 6,
        ease: 'sine.out',
        onUpdate: () => {
          time.textContent = `${pad(Math.floor(clock.s / 60))}:${pad(Math.floor(clock.s % 60))}`;
        },
      });
      [700, 1900, 3200].forEach((ms, i) => timers.later(() => ticks[i].classList.add('is-done'), ms));

      return () => {
        timers.clear();
        bars.forEach((bar) => {
          bar.style.transition = '';
          bar.style.transform = '';
        });
      };
    },
    { dependencies: [active], scope: ref, revertOnUpdate: true }
  );

  return (
    <div className="demo demo--call" aria-hidden="true" ref={ref}>
      <div className="call__tiles">
        <div className="call__tile">
          <span className="call__av">YOU</span>
          <span className="call__name">You</span>
        </div>
        <div className="call__tile is-speaking">
          <span className="call__av call__av--lz">
            <LogoMark />
          </span>
          <span className="call__name">Senior engineer</span>
        </div>
      </div>
      <div className="call__wave">
        {Array.from({ length: barCount }, (_, i) => (
          <i key={i} />
        ))}
      </div>
      <div className="call__foot">
        <span className="call__rec mono">
          <span />
          REC
        </span>
        <span className="call__time mono">00:00</span>
      </div>
      <ol className="call__agenda">
        {agenda.map((item) => (
          <li key={item}>
            <span className="tick" />
            {item}
          </li>
        ))}
      </ol>
    </div>
  );
}

/* 02 — the proposal writes itself, then gets stamped */
export function DocDemo({ active }) {
  const ref = useRef(null);
  const d = demos.doc;

  useGSAP(
    () => {
      if (prefersReducedMotion() || !active) return;
      const root = ref.current;
      const lines = root.querySelectorAll('.doc__line, .doc__gantt i');
      const chips = root.querySelectorAll('.doc__chips em');
      const price = root.querySelector('.doc__price');
      const stamp = root.querySelector('.stamp');

      gsap.fromTo(
        lines,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.9, delay: 0.2, stagger: 0.22, ease: 'expo.out' }
      );
      gsap.fromTo(
        chips,
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.5, delay: 0.5, stagger: 0.09, ease: 'expo.out' }
      );
      gsap.fromTo(price, { opacity: 0 }, { opacity: 1, duration: 0.5, delay: 1.5, ease: 'none' });
      gsap.fromTo(
        stamp,
        { opacity: 0, scale: 2.4, rotate: -28 },
        { opacity: 1, scale: 1, rotate: -10, duration: 0.7, delay: 2, ease: 'back.out(1.7)' }
      );
    },
    { dependencies: [active], scope: ref, revertOnUpdate: true }
  );

  return (
    <div className="demo demo--doc" aria-hidden="true" ref={ref}>
      <div className="doc">
        <p className="doc__title">
          Proposal <span className="mono">v1 · sample</span>
        </p>
        <div className="doc__row">
          <span className="mono">Scope</span>
          <span className="doc__line" style={{ '--w': d.scopeWidth }} />
        </div>
        <div className="doc__row">
          <span className="mono">Stack</span>
          <span className="doc__chips">
            {d.stack.map((item) => (
              <em key={item}>{item}</em>
            ))}
          </span>
        </div>
        <div className="doc__row">
          <span className="mono">Timeline</span>
          <span className="doc__gantt">
            {d.gantt.map(([start, end]) => (
              <i key={start} style={{ '--s': start, '--e': end }} />
            ))}
          </span>
        </div>
        <div className="doc__row">
          <span className="mono">Sprints</span>
          <span className="doc__line" style={{ '--w': d.sprintsWidth }} />
        </div>
        <div className="doc__row doc__row--price">
          <span className="mono">Price</span>
          <span className="doc__price">{d.price}</span>
        </div>
      </div>
      <span className="stamp mono">
        Delivered
        <br />
        in 48h
      </span>
    </div>
  );
}

/* 03 — tasks move across the sprint board, the Friday staging links light up */
const PLAN = [
  [600, 0, 1],
  [1700, 0, 2],
  [1900, 1, 1],
  [3000, 1, 2],
  [3200, 2, 1],
  [4400, 2, 2],
];

export function BoardDemo({ active }) {
  const ref = useRef(null);
  const cardRefs = useRef([]);
  const before = useRef(null); // card positions measured just before a move (for the FLIP)
  const [cols, setCols] = useState([0, 0, 0]);
  const { columns, cards, sprints, fridays } = demos.board;

  // FLIP: after a card changes column, start it at its old position and glide to the new one.
  useLayoutEffect(() => {
    const first = before.current;
    before.current = null;
    if (!first) return;
    cardRefs.current.forEach((card, k) => {
      if (!card || !first[k]) return;
      const last = card.getBoundingClientRect();
      const dx = first[k].left - last.left;
      const dy = first[k].top - last.top;
      if (dx || dy) {
        gsap.fromTo(
          card,
          { x: dx, y: dy, scale: 1.04 },
          { x: 0, y: 0, scale: 1, duration: 0.75, ease: 'expo.inOut', clearProps: 'transform' }
        );
      }
    });
  }, [cols]);

  useGSAP(
    () => {
      const fill = ref.current.querySelector('.sprints__fill');
      if (prefersReducedMotion()) {
        // finished state (set here, not during render, so server and browser markup match)
        setCols([2, 2, 2]);
        gsap.set(fill, { scaleX: 1 });
        return;
      }
      if (!active) return;

      const timers = createTimers();
      const run = () => {
        before.current = null;
        setCols([0, 0, 0]);
        gsap.fromTo(fill, { scaleX: 0 }, { scaleX: 1, duration: 5.2, delay: 0.3, ease: 'none' });
        PLAN.forEach(([ms, k, col]) =>
          timers.later(() => {
            before.current = cardRefs.current.map((card) => card && card.getBoundingClientRect());
            setCols((current) => current.map((value, i) => (i === k ? col : value)));
          }, ms)
        );
        timers.later(run, 7000); // keep the sprint cycling
      };
      run();

      return () => {
        timers.clear();
        before.current = null;
        setCols([0, 0, 0]);
      };
    },
    { dependencies: [active], scope: ref, revertOnUpdate: true }
  );

  return (
    <div className="demo demo--board" aria-hidden="true" ref={ref}>
      <div className="board">
        {columns.map((name, col) => (
          <div className="board__col" data-col={col} key={name}>
            <p className="mono">{name}</p>
            {cards.map(
              (card, k) =>
                cols[k] === col && (
                  <div
                    className="kcard"
                    key={card.label}
                    ref={(node) => (cardRefs.current[k] = node)}
                  >
                    <span className="kcard__tag">{card.tag}</span>
                    {card.label}
                  </div>
                )
            )}
          </div>
        ))}
      </div>
      <div className="sprints mono">
        {sprints.map((name) => (
          <span key={name}>{name}</span>
        ))}
        <div className="sprints__track">
          <i className="sprints__fill" />
          {fridays.map((x) => (
            <b key={x} style={{ '--x': x }}>
              Fri · staging
            </b>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 04 — the deploy log types out, the handoff checklist completes */
export function TermDemo({ active }) {
  const ref = useRef(null);
  const [typed, setTyped] = useState(null); // null = show the whole first line
  const { lines, handoff } = demos.term;
  const first = lines[0][1];

  useGSAP(
    () => {
      const root = ref.current;
      const ticks = Array.from(root.querySelectorAll('.handoff li'));
      if (prefersReducedMotion()) {
        ticks.forEach((tick) => tick.classList.add('is-done'));
        return;
      }
      if (!active) return;

      const rest = Array.from(root.querySelectorAll('[data-l]')).slice(1);
      const timers = createTimers();
      ticks.forEach((tick) => tick.classList.remove('is-done'));
      gsap.set(rest, { opacity: 0 });
      setTyped(0);

      const counter = { n: 0 };
      gsap.to(counter, {
        n: first.length,
        duration: 0.7,
        ease: 'none',
        onUpdate: () => setTyped(Math.round(counter.n)),
      });
      rest.forEach((line, i) =>
        timers.later(
          () => gsap.fromTo(line, { opacity: 0, x: -6 }, { opacity: 1, x: 0, duration: 0.4, ease: 'expo.out' }),
          1000 + i * 520
        )
      );
      ticks.forEach((tick, i) => timers.later(() => tick.classList.add('is-done'), 3300 + i * 380));

      return () => {
        timers.clear();
        setTyped(null);
      };
    },
    { dependencies: [active], scope: ref, revertOnUpdate: true }
  );

  return (
    <div className="demo demo--term" aria-hidden="true" ref={ref}>
      <div className="term">
        {lines.map(([tone, text], i) => (
          <p data-l="" className={tone || undefined} key={text}>
            {i === 0 && typed !== null ? text.slice(0, typed) : text}
          </p>
        ))}
      </div>
      <ol className="handoff">
        {handoff.map((item) => (
          <li key={item}>
            <span className="tick" />
            {item}
          </li>
        ))}
      </ol>
    </div>
  );
}

export const demoComponents = [CallDemo, DocDemo, BoardDemo, TermDemo];
