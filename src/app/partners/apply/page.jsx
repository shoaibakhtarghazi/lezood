import '@/styles/sections/services-page.css'; // shared page hero (.sv-hero)
import '@/styles/sections/forms-extra.css';
import '@/styles/sections/partner-pages.css';
import Link from 'next/link';
import { partnerPage, partnerForm } from '@/data/partner';
import SpotlightCard from '@/components/ui/SpotlightCard';
import ServiceIcon from '@/components/sections/services/ServiceIcon';
import PartnerForm from '@/components/forms/PartnerForm';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Become a Partner',
  description: partnerPage.description,
  path: '/partners/apply',
});

export default function PartnerApplyPage() {
  return (
    <>
      <section className="sv-hero" aria-labelledby="partner-title">
        <div className="wrap sv-hero__inner" data-reveal="">
          <p className="eyebrow mono">{partnerPage.eyebrow}</p>
          <h1 id="partner-title" className="h1">
            Become a Lezood <em>Partner</em>
          </h1>
          <p className="lede">{partnerPage.lede}</p>
        </div>
      </section>

      <section className="sec sec--tight" aria-label="Partner benefits">
        <div className="wrap">
          <ul className="pt-perks">
            {partnerPage.perks.map((perk) => (
              <SpotlightCard as="li" className="pt-perk" data-reveal="" key={perk.title}>
                <span className="ct-icon" aria-hidden="true">
                  <ServiceIcon name={perk.icon} />
                </span>
                <div>
                  <h2>{perk.title}</h2>
                  <p>{perk.text}</p>
                </div>
              </SpotlightCard>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="application-title">
        <div className="wrap">
          <SpotlightCard as="div" className="pt-card" data-reveal="">
            <div className="ct-head">
              <span className="ct-icon" aria-hidden="true">
                <ServiceIcon name="users" />
              </span>
              <div>
                <h2 id="application-title">{partnerForm.title}</h2>
                <p>{partnerForm.sub}</p>
              </div>
            </div>
            <PartnerForm />
            <p className="ct-note mono">{partnerForm.terms}</p>
            <p className="pt-switch">
              Already a partner?{' '}
              <Link className="link" href="/partner/login">
                Log in <ServiceIcon name="login" />
              </Link>
            </p>
          </SpotlightCard>
        </div>
      </section>
    </>
  );
}
