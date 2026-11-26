import '@/styles/sections/services-page.css';
import { servicesPage, serviceBlocks, methodology, servicesCta } from '@/data/services';
import SectionHead from '@/components/ui/SectionHead';
import SpotlightCard from '@/components/ui/SpotlightCard';
import Button from '@/components/ui/Button';
import ServiceBlock from '@/components/sections/services/ServiceBlock';
import ServiceIcon from '@/components/sections/services/ServiceIcon';
import ServiceStackMotion from '@/components/sections/services/ServiceStackMotion';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Services',
  description: servicesPage.description,
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <section className="sv-hero" aria-labelledby="services-title">
        <div className="wrap sv-hero__inner" data-reveal="">
          <p className="eyebrow mono">{servicesPage.eyebrow}</p>
          <h1 id="services-title" className="h1">
            Architecting Digital <em>Precision</em>
          </h1>
          <p className="lede">{servicesPage.lede}</p>
          <ul className="sv-trust">
            {servicesPage.trust.map(({ icon, label }) => (
              <li key={label}>
                <ServiceIcon name={icon} />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec" aria-label="What we build">
        <div className="wrap sv-list">
          {serviceBlocks.map((service, i) => (
            <ServiceBlock key={service.id} service={service} flip={i % 2 === 1} />
          ))}
          <ServiceStackMotion />
        </div>
      </section>

      <section className="sec" aria-labelledby="method-title">
        <div className="wrap">
          <SectionHead
            id="method-title"
            eyebrow={methodology.eyebrow}
            title={
              <>
                How <em>we work</em>
              </>
            }
            sub={methodology.sub}
          />
          <ol className="sv-steps">
            {methodology.steps.map((step) => (
              <SpotlightCard as="li" className="sv-step" data-reveal="" key={step.no}>
                <span className="sv-step__no mono" aria-hidden="true">
                  {step.no}
                </span>
                <p className="sv-step__label mono">{step.label}</p>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </SpotlightCard>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec" aria-labelledby="cta-title">
        <div className="wrap">
          <div className="sv-cta" data-reveal="">
            <p className="eyebrow mono">
              <ServiceIcon name="calendar" />
              {servicesCta.eyebrow}
            </p>
            <h2 id="cta-title" className="h2">
              Ready to start <em>your project</em>?
            </h2>
            <p className="sv-cta__text">{servicesCta.text}</p>
            <div className="sv-cta__actions">
              <Button href={servicesCta.primary.href} arrow magnetic>
                {servicesCta.primary.label}
              </Button>
              <Button href={servicesCta.secondary.href} variant="ghost">
                {servicesCta.secondary.label}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
