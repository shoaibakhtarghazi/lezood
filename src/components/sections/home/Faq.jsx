import Link from 'next/link';
import { faq } from '@/data/why';
import Accordion from '@/components/ui/Accordion';

// Home: frequently asked questions.
export default function Faq() {
  return (
    <section className="sec" id="faq" aria-labelledby="faq-title">
      <div className="wrap faq">
        <header className="sec__head faq__head" data-reveal="">
          <p className="eyebrow mono">{faq.eyebrow}</p>
          <h2 id="faq-title" className="h2">
            Straight <em>answers</em>.
          </h2>
          <p className="sec__sub">
            Something else?{' '}
            <Link className="link" href="/contact">
              Ask us directly
            </Link>{' '}
            — a senior engineer replies within 24 hours.
          </p>
        </header>
        <Accordion items={faq.items} data-reveal="" />
      </div>
    </section>
  );
}
