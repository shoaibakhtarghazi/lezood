import '@/styles/sections/services-page.css'; // shared page hero (.sv-hero, .sv-trust)
import '@/styles/sections/forms-extra.css';
import '@/styles/sections/contact-page.css';
import { site } from '@/data/site';
import {
  contactPage,
  serviceOptions,
  contactForm,
  contactSide,
  contactBadges,
} from '@/data/contact';
import SpotlightCard from '@/components/ui/SpotlightCard';
import ServiceIcon from '@/components/sections/services/ServiceIcon';
import ContactForm from '@/components/forms/ContactForm';
import CopyEmail from '@/components/forms/CopyEmail';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Contact',
  description: contactPage.description,
  path: '/contact',
});

// `?service=` comes from the "Discuss ..." buttons on the home page and preselects the option.
export default async function ContactPageRoute({ searchParams }) {
  const { service } = await searchParams;
  const defaultService = serviceOptions.includes(service) ? service : serviceOptions[0];
  const whatsapp = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(contactSide.whatsapp.message)}`;
  const phone = `+${site.whatsapp.slice(0, 2)} ${site.whatsapp.slice(2, 5)} ${site.whatsapp.slice(5)}`;

  return (
    <>
      <section className="sv-hero" aria-labelledby="contact-title">
        <div className="wrap sv-hero__inner" data-reveal="">
          <p className="eyebrow mono">{contactPage.eyebrow}</p>
          <h1 id="contact-title" className="h1">
            Let&apos;s Talk <em>Architecture</em>
          </h1>
          <p className="lede">{contactPage.lede}</p>
          <ul className="sv-trust">
            {contactPage.trust.map(({ icon, label }) => (
              <li key={label}>
                <ServiceIcon name={icon} />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec" aria-label="Get in touch">
        <div className="wrap ct-grid">
          <SpotlightCard as="div" className="ct-card ct-card--form" data-reveal="">
            <div className="ct-head">
              <span className="ct-icon" aria-hidden="true">
                <ServiceIcon name="code" />
              </span>
              <div>
                <h2>{contactForm.title}</h2>
                <p>{contactForm.sub}</p>
              </div>
              <span className="ct-pill mono">
                <span className="sv-dot" aria-hidden="true" />
                {contactForm.pill}
              </span>
            </div>
            <ContactForm services={serviceOptions} defaultService={defaultService} />
            <p className="ct-note mono">
              <ServiceIcon name="lock" />
              {contactForm.privacy}
            </p>
          </SpotlightCard>

          <div className="ct-side">
            <SpotlightCard as="div" className="ct-card" data-reveal="">
              <p className="ct-badge mono">{contactSide.whatsapp.badge}</p>
              <h2 className="ct-title">{contactSide.whatsapp.title}</h2>
              <p className="ct-text">{contactSide.whatsapp.text}</p>
              <a className="ct-wa" href={whatsapp} target="_blank" rel="noopener noreferrer">
                <ServiceIcon name="chat" />
                <span>
                  {contactSide.whatsapp.label}
                  <b className="mono">{phone}</b>
                </span>
                <ServiceIcon name="arrowUpRight" />
                <span className="sr"> (opens in new tab)</span>
              </a>
            </SpotlightCard>

            <SpotlightCard as="div" className="ct-card" data-reveal="">
              <p className="ct-label mono">
                <ServiceIcon name="mail" />
                {contactSide.inboxLabel}
              </p>
              <CopyEmail email={site.email} />
            </SpotlightCard>

            <SpotlightCard as="div" className="ct-card" data-reveal="">
              <p className="ct-label mono">
                <ServiceIcon name="pin" />
                {contactSide.locationLabel}
              </p>
              <p className="ct-place">{site.location}</p>
              <p className="ct-text">{contactSide.locationNote}</p>
            </SpotlightCard>
          </div>
        </div>
        <div className="wrap">
          <ul className="sv-trust ct-badges">
            {contactBadges.map(({ icon, label }) => (
              <li key={label}>
                <ServiceIcon name={icon} />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
