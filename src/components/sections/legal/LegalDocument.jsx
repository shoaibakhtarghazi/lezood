import '@/styles/sections/legal-page.css';
import Link from 'next/link';
import { legalUpdated } from '@/data/legal';

const slug = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

// A legal page: heading, a short table of contents, then the numbered sections.
// Content comes from src/data/legal.js.
export default function LegalDocument({ doc }) {
  return (
    <section className="lg" aria-labelledby="legal-title">
      <div className="wrap lg__wrap">
        <header className="lg__head" data-reveal="">
          <p className="eyebrow mono">Legal</p>
          <h1 id="legal-title" className="h1">
            {doc.title}
          </h1>
          <p className="lg__updated mono">Last updated: {legalUpdated}</p>
          <p className="lede">{doc.intro}</p>
        </header>

        <nav className="lg__toc" aria-label="On this page">
          <p className="lg__toc-title mono">On this page</p>
          <ol>
            {doc.sections.map((section) => (
              <li key={section.heading}>
                <a href={`#${slug(section.heading)}`}>{section.heading}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="lg__doc">
          {doc.sections.map((section, i) => (
            <section key={section.heading} id={slug(section.heading)} aria-labelledby={`h-${slug(section.heading)}`}>
              <h2 id={`h-${slug(section.heading)}`}>
                <span className="mono" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {section.heading}
              </h2>
              {section.body.map((block, k) =>
                typeof block === 'string' ? (
                  <p key={k}>{block}</p>
                ) : (
                  <ul key={k}>
                    {block.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )
              )}
            </section>
          ))}
        </div>

        <p className="lg__more">
          Questions? <a className="link" href="mailto:hello@lezood.com">hello@lezood.com</a> ·{' '}
          <Link className="link" href="/contact">
            Contact page
          </Link>
        </p>
      </div>
    </section>
  );
}
