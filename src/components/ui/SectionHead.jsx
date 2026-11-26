import Link from 'next/link';
import { cn } from '@/lib/cn';

/**
 * Section heading block: small mono eyebrow, big title, optional sub line.
 * Put <em>..</em> inside `title` for the green serif accent words.
 * `action={{ href, label }}` adds a link on the right (the "row" layout).
 * `id` is for aria-labelledby on the section.
 */
export default function SectionHead({ eyebrow, title, sub, id, action, className, reveal = true }) {
  const text = (
    <>
      {eyebrow && <p className="eyebrow mono">{eyebrow}</p>}
      <h2 id={id} className="h2">
        {title}
      </h2>
      {sub && <p className="sec__sub">{sub}</p>}
    </>
  );

  return (
    <header
      className={cn('sec__head', action && 'sec__head--row', className)}
      {...(reveal ? { 'data-reveal': '' } : {})}
    >
      {action ? (
        <>
          <div>{text}</div>
          <Link href={action.href} className="link">
            {action.label} <span aria-hidden="true">→</span>
          </Link>
        </>
      ) : (
        text
      )}
    </header>
  );
}