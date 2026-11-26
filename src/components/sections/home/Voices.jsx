import { voices } from '@/data/why';
import SectionHead from '@/components/ui/SectionHead';
import SpotlightCard from '@/components/ui/SpotlightCard';

// Home: three client quotes.
export default function Voices() {
  return (
    <section className="sec sec--tight" aria-labelledby="voices-title">
      <div className="wrap">
        <SectionHead
          id="voices-title"
          eyebrow={voices.eyebrow}
          title={
            <>
              What founders say <em>after launch</em>.
            </>
          }
        />
        <div className="voices">
          {voices.quotes.map((quote) => (
            <SpotlightCard as="figure" className="quote" data-reveal="" key={quote.name}>
              <blockquote>
                <p>“{quote.text}”</p>
              </blockquote>
              <figcaption>
                <span className="avatar" aria-hidden="true">
                  {quote.initials}
                </span>
                <span>
                  <b>{quote.name}</b>
                  {quote.role}
                </span>
              </figcaption>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
