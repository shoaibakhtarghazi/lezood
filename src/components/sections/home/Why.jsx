import { why } from '@/data/why';
import SectionHead from '@/components/ui/SectionHead';
import SpotlightCard from '@/components/ui/SpotlightCard';
import Reveal from '@/components/ui/Reveal';
import LogoMark from '@/components/ui/LogoMark';
import Icon from '@/components/ui/Icons';
import StatCounters from './StatCounters';

function CompareList({ points, icon }) {
  return (
    <ul>
      {points.map((point) => (
        <li key={point}>
          <Icon name={icon} />
          {point}
        </li>
      ))}
    </ul>
  );
}

// Home: Lezood vs a typical agency, then the track-record numbers.
export default function Why() {
  return (
    <section className="sec" aria-labelledby="why-title">
      <div className="wrap">
        <SectionHead
          id="why-title"
          eyebrow={why.eyebrow}
          title={
            <>
              Agency outcomes, without <em>agency layers</em>.
            </>
          }
        />

        <div className="compare">
          <SpotlightCard className="compare__card compare__card--us" data-reveal="">
            <p className="compare__title">
              <LogoMark />
              {why.us.title}
            </p>
            <CompareList points={why.us.points} icon="check" />
          </SpotlightCard>
          <Reveal className="compare__card">
            <p className="compare__title">{why.them.title}</p>
            <CompareList points={why.them.points} icon="cross" />
          </Reveal>
        </div>

        <div className="stats" aria-label="Track record">
          {why.stats.map((stat) => (
            <Reveal className="stat" key={stat.label}>
              <b data-count={stat.end} data-suffix={stat.suffix} data-dec={stat.decimals}>
                {stat.end.toFixed(stat.decimals)}
                {stat.suffix}
              </b>
              <span>{stat.label}</span>
            </Reveal>
          ))}
        </div>
        <StatCounters />
      </div>
    </section>
  );
}
