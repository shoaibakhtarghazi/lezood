'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';
import { prefersReducedMotion } from '@/lib/env';
import ProjectCard from './ProjectCard';

/**
 * Filter buttons + the project grid.
 * Choosing a filter: the cards that drop out fade away, the others glide to their new places
 * (a FLIP animation: measure, change, play from the old position) and new ones fade in.
 * With reduced motion the grid just switches.
 */
export default function PortfolioGrid({ projects, filters }) {
  const [active, setActive] = useState('all');
  const cards = useRef({}); // project id -> <li>
  const before = useRef(null); // card positions measured just before the change
  const busy = useRef(false);

  const matches = (project, key) => key === 'all' || project.categories.includes(key);
  const shown = projects.filter((project) => matches(project, active)).length;

  useLayoutEffect(() => {
    const first = before.current;
    before.current = null;
    if (!first) return;

    projects.forEach((project) => {
      const el = cards.current[project.id];
      if (!el) return;
      gsap.killTweensOf(el);
      if (!matches(project, active)) {
        gsap.set(el, { clearProps: 'opacity,transform' }); // reset the cards that faded out
        return;
      }
      const start = first[project.id];
      if (start) {
        const end = el.getBoundingClientRect();
        gsap.fromTo(
          el,
          { x: start.left - end.left, y: start.top - end.top },
          { x: 0, y: 0, duration: 0.7, ease: 'expo.inOut', clearProps: 'transform' }
        );
      } else {
        gsap.fromTo(
          el,
          { opacity: 0, scale: 0.94, y: 16 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.6,
            delay: 0.1,
            ease: 'expo.out',
            clearProps: 'opacity,transform',
          }
        );
      }
    });
  }, [active, projects]);

  const choose = (key) => {
    if (key === active || busy.current) return;
    if (prefersReducedMotion()) {
      setActive(key);
      return;
    }

    const positions = {};
    const leaving = [];
    projects.forEach((project) => {
      const el = cards.current[project.id];
      if (!el || el.hidden) return;
      positions[project.id] = el.getBoundingClientRect();
      if (!matches(project, key)) leaving.push(el);
    });
    before.current = positions;

    const apply = () => {
      busy.current = false;
      setActive(key);
    };
    busy.current = true;
    if (leaving.length) {
      gsap.to(leaving, { opacity: 0, scale: 0.94, duration: 0.25, ease: 'power2.in', onComplete: apply });
    } else {
      apply();
    }
  };

  return (
    <>
      <div className="pf-filters" role="group" aria-label="Filter projects by category">
        {filters.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            className="pf-filter"
            aria-pressed={key === active}
            onClick={() => choose(key)}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="pf-count mono" role="status">
        Showing {shown} {shown === 1 ? 'project' : 'projects'}
      </p>
      <ul className="pf-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            hidden={!matches(project, active)}
            innerRef={(el) => {
              cards.current[project.id] = el;
            }}
          />
        ))}
      </ul>
    </>
  );
}
