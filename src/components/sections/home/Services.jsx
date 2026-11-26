import Link from 'next/link';
import { services } from '@/data/home';
import { serviceMocks } from '@/components/mocks/ServiceMocks';
import SectionHead from '@/components/ui/SectionHead';
import SpotlightCard from '@/components/ui/SpotlightCard';
import Icon from '@/components/ui/Icons';
import BentoMotion from './BentoMotion';

function ServiceCard({ item }) {
  const Mock = serviceMocks[item.id];

  const visual = (
    <div className="card__visual" aria-hidden="true">
      <Mock />
    </div>
  );

  const text = (
    <div className="card__text">
      <p className="card__kicker mono">
        <span className="card__icon" aria-hidden="true">
          <Icon name={item.icon} />
        </span>
        {item.kicker}
      </p>
      <h3>{item.title}</h3>
      <p>{item.text}</p>
      {item.tags && (
        <ul className="card__tags">
          {item.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      )}
      <Link className="card__cta" href={`/contact?service=${encodeURIComponent(item.service)}`}>
        {item.cta} <span aria-hidden="true">→</span>
      </Link>
    </div>
  );

  return (
    <SpotlightCard as="article" className={`card card--${item.id}`} data-reveal="">
      {item.visualFirst ? (
        <>
          {visual}
          {text}
        </>
      ) : (
        <>
          {text}
          {visual}
        </>
      )}
    </SpotlightCard>
  );
}

// Home: the four services as a bento grid.
export default function Services() {
  return (
    <section className="sec" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <SectionHead
          id="services-title"
          eyebrow={services.eyebrow}
          title={
            <>
              Four ways we put software <em>to work</em>.
            </>
          }
          sub={services.sub}
        />
        <div className="bento">
          {services.items.map((item) => (
            <ServiceCard key={item.id} item={item} />
          ))}
        </div>
        <BentoMotion />
      </div>
    </section>
  );
}
