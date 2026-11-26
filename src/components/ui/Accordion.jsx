'use client';

import { useId, useState } from 'react';
import { cn } from '@/lib/cn';
import { ScrollTrigger } from '@/lib/gsap';

/**
 * Accessible accordion. items: [{ question: string, answer: ReactNode }].
 * Several items can be open at once. Closed answers stay in the HTML (good for SEO)
 * but are inert, so they cannot be focused or read out while collapsed.
 */
export default function Accordion({ items, className, ...rest }) {
  const base = useId();
  const [open, setOpen] = useState(() => new Set());

  const toggle = (index) => {
    setOpen((previous) => {
      const next = new Set(previous);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
    setTimeout(() => ScrollTrigger.refresh(), 500); // the page just got taller or shorter
  };

  return (
    <div className={cn('acc', className)} {...rest}>
      {items.map(({ question, answer }, index) => {
        const isOpen = open.has(index);
        const buttonId = `${base}-b${index}`;
        const panelId = `${base}-p${index}`;
        return (
          <div className="acc__item" key={question}>
            <h3>
              <button
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
              >
                {question}
                <span className="acc__icon" aria-hidden="true" />
              </button>
            </h3>
            <div className="acc__panel" id={panelId} role="region" aria-labelledby={buttonId}>
              <div inert={!isOpen}>
                <p>{answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}