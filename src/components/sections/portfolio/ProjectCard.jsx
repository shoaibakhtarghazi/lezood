'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Icon from '@/components/ui/Icons';

// Descriptions longer than this get a "Show more" toggle (the text is cut to three lines).
const LONG = 150;

/** One project card. `innerRef` lets the grid measure it for the filter animation. */
export default function ProjectCard({ project, hidden, innerRef }) {
  const [open, setOpen] = useState(false);
  const cardRef = useRef(null);
  const { id, name, domain, badge, label, brand, image, description, tags } = project;
  const url = `https://${domain}`;
  const long = description.length > LONG;
  const descId = `pf-desc-${id}`;

  // An expanded card closes when you click anywhere outside it, or press Escape.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event) => {
      if (cardRef.current && !cardRef.current.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <li
      className={`pf-card${open ? ' is-open' : ''}`}
      ref={(node) => {
        cardRef.current = node;
        innerRef(node); // the grid needs the element too (filter animation)
      }}
      hidden={hidden}
      style={{ '--brand': brand }}
      data-spot=""
    >
      <a
        className="pf-media"
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
      >
        {image ? (
          <Image src={image} alt="" fill sizes="(min-width: 1240px) 400px, (min-width: 760px) 45vw, 96vw" />
        ) : (
          <span className="pf-ph">
            <b>{name[0]}</b>
            <span className="mono">{domain}</span>
          </span>
        )}
      </a>

      <div className="pf-body">
        <p className="pf-top">
          <span className="pf-label mono">{label}</span>
          {badge && <span className="pf-badge mono">{badge}</span>}
        </p>
        <h3>{name}</h3>
        <a className="pf-domain mono" href={url} target="_blank" rel="noopener noreferrer">
          <Icon name="lock" />
          {domain} <span aria-hidden="true">↗</span>
          <span className="sr"> (opens in new tab)</span>
        </a>
        <p className={`pf-desc${long && !open ? ' is-clamped' : ''}`} id={descId}>
          {description}
        </p>
        {long ? (
          <button
            type="button"
            className="pf-more mono"
            aria-expanded={open}
            aria-controls={descId}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? 'Show less' : 'Show more'}
          </button>
        ) : (
          // keeps the card the same height as the ones that have a "Show more" button
          <span className="pf-more pf-more--ghost" aria-hidden="true" />
        )}
        {/* always rendered, so every card has the same height even with no tags */}
        <ul className="pf-tags" aria-label="Technologies" aria-hidden={tags.length === 0 || undefined}>
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </li>
  );
}
