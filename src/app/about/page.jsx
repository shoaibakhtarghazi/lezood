import '@/styles/sections/services-page.css'; // shared page hero (.sv-hero) and closing card (.sv-cta)
import '@/styles/sections/about-page.css';
import {
  aboutPage,
  philosophy,
  whyLezood,
  collective,
  arsenal,
  aboutCta,
} from '@/data/about';
import SectionHead from '@/components/ui/SectionHead';
import SpotlightCard from '@/components/ui/SpotlightCard';
import Reveal from '@/components/ui/Reveal';
import Button from '@/components/ui/Button';
import ServiceIcon from '@/components/sections/services/ServiceIcon';
import CoreCard from '@/components/sections/about/CoreCard';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'About',
  description: aboutPage.description,
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <section className="sv-hero" aria-labelledby="about-title">
        <div className="wrap sv-hero__inner" data-reveal="">
          <p className="eyebrow mono">{aboutPage.eyebrow}</p>
          <h1 id="about-title" className="h1">
            Architecting Software with <em>Passion and Precision</em>
          </h1>
          <p className="lede">{aboutPage.lede}</p>
        </div>
      </section>

      <section className="sec sec--tight" aria-label="At a glance">
        <div className="wrap">
          <div className="stats">
            {aboutPage.stats.map(([value, label]) => (
              <Reveal className="stat" key={label}>
                <b>{value}</b>
                <span>{label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="philosophy-title">
        <div className="wrap ab-philosophy">
          <div className="ab-philosophy__text" data-reveal="">
            <p id="philosophy-title" className="eyebrow mono">
              {philosophy.eyebrow}
            </p>
            <blockquote className="ab-quote">
              <p>“{philosophy.quote}”</p>
            </blockquote>
            {philosophy.paragraphs.map((paragraph) => (
              <p className="ab-copy" key={paragraph}>
                {paragraph}
              </p>
            ))}
            <ul className="ab-pillars">
              {philosophy.pillars.map((pillar) => (
                <li key={pillar.title}>
                  <span className="ab-icon" aria-hidden="true">
                    <ServiceIcon name={pillar.icon} />
                  </span>
                  <div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal="">
            <CoreCard core={philosophy.core} />
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="why-about-title">
        <div className="wrap">
          <SectionHead
            id="why-about-title"
            eyebrow={whyLezood.eyebrow}
            title={
              <>
                Precision Engineering Without the <em>Agency Fluff</em>
              </>
            }
            sub={whyLezood.sub}
          />
          <div className="ab-why">
            {whyLezood.items.map((item) => (
              <SpotlightCard as="article" className="ab-card" data-reveal="" key={item.title}>
                <span className="ab-icon" aria-hidden="true">
                  <ServiceIcon name={item.icon} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <p className="ab-tag mono">
                  {item.tag} <span aria-hidden="true">→</span>
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="collective-title">
        <div className="wrap">
          <SectionHead
            id="collective-title"
            eyebrow={collective.eyebrow}
            title={
              <>
                Small Team, <em>Massive Velocity</em>
              </>
            }
            sub={collective.sub}
          />
          <p className="ab-badge mono">
            <ServiceIcon name="shieldCheck" />
            {collective.badge}
          </p>
          <ul className="ab-team">
            {collective.roles.map((role) => (
              <SpotlightCard as="li" className="ab-card" data-reveal="" key={role.title}>
                <p className="ab-kicker mono">
                  <span className="ab-icon" aria-hidden="true">
                    <ServiceIcon name={role.icon} />
                  </span>
                  {role.kicker}
                </p>
                <h3>{role.title}</h3>
                <p>{role.text}</p>
                <ul className="sv-tags" aria-label="Technologies">
                  {role.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </SpotlightCard>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec sec--tight" aria-labelledby="arsenal-title">
        <div className="wrap" data-reveal="">
          <h2 id="arsenal-title" className="ab-arsenal__title mono">
            {arsenal.title}
          </h2>
          <ul className="ab-arsenal">
            {arsenal.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="about-cta-title">
        <div className="wrap">
          <div className="sv-cta" data-reveal="">
            <p className="eyebrow mono">{aboutCta.eyebrow}</p>
            <h2 id="about-cta-title" className="h2">
              Let&apos;s build something exceptional <em>together</em>
            </h2>
            <p className="sv-cta__text">{aboutCta.text}</p>
            <div className="sv-cta__actions">
              <Button href={aboutCta.primary.href} arrow magnetic>
                {aboutCta.primary.label}
              </Button>
              <Button href={aboutCta.secondary.href} variant="ghost">
                {aboutCta.secondary.label}
              </Button>
            </div>
            <p className="ab-meta mono">{aboutCta.meta.join(' · ')}</p>
          </div>
        </div>
      </section>
    </>
  );
}
