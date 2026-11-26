'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { prefersReducedMotion } from '@/lib/env';
import { getLenis } from '@/lib/scroll';
import { process as intro, stages } from '@/data/process';
import { demoComponents } from './ProcessDemos';

const clamp01 = (v) => Math.min(1, Math.max(0, v));

/**
 * Home: "From idea to production in weeks".
 * A four-stage timeline (a WAI-ARIA tab list) above a live "stage window".
 * On desktop the section is pinned and scrolling walks through the stages; the tabs stay
 * clickable (a click scrolls to that stage). On small screens and under reduced motion it is
 * a plain tab list with no pinning.
 */
export default function Process() {
  const [current, setCurrent] = useState(0);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const winRef = useRef(null);
  const railRef = useRef(null);
  const fillRef = useRef(null);
  const packetRef = useRef(null);
  const nodeRefs = useRef([]);
  const paneRefs = useRef([]);
  const pinTrigger = useRef(null);
  const firstRender = useRef(true);
  const railValue = useRef({ v: 0 });

  const setRail = useCallback((p) => {
    const value = clamp01(p);
    railValue.current.v = value;
    if (fillRef.current) fillRef.current.style.transform = `scaleX(${value})`;
    if (packetRef.current) packetRef.current.style.left = `${value * 100}%`;
  }, []);

  // Desktop: pin the section, scroll drives the stage.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
        pinTrigger.current = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=260%',
          pin: pinRef.current,
          anticipatePin: 1,
          refreshPriority: 1,
          onUpdate: (self) => {
            setRail((self.progress * 4) / 3);
            setCurrent(Math.min(3, Math.floor(self.progress * 4)));
          },
        });
        return () => {
          pinTrigger.current = null;
        };
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  // Demos only play while the window is on screen.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.3,
    });
    observer.observe(winRef.current);
    return () => observer.disconnect();
  }, []);

  // When the stage changes: keep the active tab visible, move the rail, animate the new pane.
  useEffect(() => {
    const reduced = prefersReducedMotion();
    const rail = railRef.current;
    const node = nodeRefs.current[current];
    if (rail && node && rail.scrollWidth > rail.clientWidth + 4) {
      rail.scrollTo({ left: node.offsetLeft - 16, behavior: reduced ? 'auto' : 'smooth' });
    }

    // When pinned, scrolling already drives the rail. Otherwise glide it to the stage.
    if (!pinTrigger.current) {
      if (reduced || firstRender.current) setRail(current / 3);
      else {
        gsap.to(railValue.current, {
          v: current / 3,
          duration: 0.6,
          ease: 'expo.out',
          onUpdate: () => setRail(railValue.current.v),
        });
      }
    }

    if (!firstRender.current && !reduced) {
      const pane = paneRefs.current[current];
      if (pane) {
        gsap.fromTo(
          pane.querySelector('.pane__info').children,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, ease: 'expo.out', clearProps: 'all' }
        );
        gsap.fromTo(
          pane.querySelector('.demo'),
          { y: 18, opacity: 0, scale: 0.98 },
          { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'expo.out', clearProps: 'all' }
        );
      }
    }
    firstRender.current = false;
  }, [current, setRail]);

  const choose = (index) => {
    const trigger = pinTrigger.current;
    const lenis = getLenis();
    if (trigger && lenis) {
      const y = trigger.start + (trigger.end - trigger.start) * ((index + 0.5) / 4);
      lenis.scrollTo(y, { duration: 1.1 });
    } else {
      setCurrent(index);
    }
  };

  // Keyboard: arrows move between stages (WAI-ARIA tabs pattern).
  const onKeyDown = (event) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (step === undefined && event.key !== 'Home' && event.key !== 'End') return;
    event.preventDefault();
    const last = stages.length - 1;
    const next =
      event.key === 'Home' ? 0 : event.key === 'End' ? last : (current + step + stages.length) % stages.length;
    nodeRefs.current[next].focus();
    choose(next);
  };

  return (
    <section className="process" id="process" aria-labelledby="process-title" ref={sectionRef}>
      <div className="process__pin" ref={pinRef}>
        <div className="wrap">
          <header className="process__head">
            <div>
              <p className="eyebrow mono">{intro.eyebrow}</p>
              <h2 id="process-title" className="h2">
                From idea to production <em>in weeks</em>.
              </h2>
            </div>
            <p className="process__hint">{intro.hint}</p>
          </header>

          <div className="rail" role="tablist" aria-label="Project stages" ref={railRef} onKeyDown={onKeyDown}>
            <span className="rail__track" aria-hidden="true">
              <i className="rail__fill" ref={fillRef} />
              <i className="rail__packet" ref={packetRef} />
            </span>
            {stages.map((stage, i) => (
              <button
                key={stage.no}
                type="button"
                ref={(node) => (nodeRefs.current[i] = node)}
                className={`rail__node${i === current ? ' is-active' : ''}${i < current ? ' is-done' : ''}`}
                role="tab"
                id={`pt-${i}`}
                aria-controls={`pp-${i}`}
                aria-selected={i === current}
                tabIndex={i === current ? 0 : -1}
                onClick={() => choose(i)}
              >
                <span className="rail__dot" aria-hidden="true" />
                <span className="rail__no mono">{stage.no}</span>
                <b>{stage.name}</b>
                <span className="rail__when mono">{stage.when}</span>
              </button>
            ))}
          </div>

          <div className="win" data-stage={current} ref={winRef}>
            <div className="win__bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <span className="mono win__title">lezood / project</span>
              <span className="win__status mono">
                <span className="win__led" />
                <span className="win__state">{stages[current].state}</span>
              </span>
            </div>
            <div className="win__body">
              {stages.map((stage, i) => {
                const Demo = demoComponents[i];
                return (
                  <div
                    key={stage.no}
                    ref={(node) => (paneRefs.current[i] = node)}
                    className={`pane${i === current ? ' is-active' : ''}`}
                    role="tabpanel"
                    id={`pp-${i}`}
                    aria-labelledby={`pt-${i}`}
                    data-stage={i}
                    hidden={i !== current}
                  >
                    <div className="pane__info">
                      <p className="mono pane__kicker">{stage.kicker}</p>
                      <h3>{stage.title}</h3>
                      <p>{stage.text}</p>
                      <ul className="pane__list">
                        {stage.list.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <Demo active={inView && i === current} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
