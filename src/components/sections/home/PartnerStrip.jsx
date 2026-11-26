import Link from 'next/link';
import { partnerStrip } from '@/data/partner';

// Home: the one-line partner-program strip above the footer (styles: sections/partner-footer.css).
export default function PartnerStrip() {
  return (
    <section className="partner" aria-labelledby="partner-strip-title">
      <div className="wrap partner__row">
        <p id="partner-strip-title" className="partner__title">
          <span className="mono">{partnerStrip.label}</span> {partnerStrip.text}
        </p>
        <Link href={partnerStrip.link.href} className="link">
          {partnerStrip.link.label} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
