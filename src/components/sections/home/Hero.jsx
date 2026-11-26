import '@/styles/sections/hero-intro.css';
import { hero } from '@/data/hero';
import Button from '@/components/ui/Button';
import HeroMotion from './HeroMotion';

// Each word sits in an overflow-hidden box so it can rise into view (see HeroMotion).
const wordBox = {
  display: 'inline-block',
  overflow: 'hidden',
  verticalAlign: 'top',
  paddingBottom: '.08em',
  marginBottom: '-.08em',
};

function Headline() {
  return (
    <h1 id="hero-title" className="h1">
      {hero.title.map(({ text, em }, i) => (
        <span key={text}>
          {i > 0 && ' '}
          <span className="w" style={wordBox}>
            {em ? (
              <em style={{ display: 'inline-block' }}>{text}</em>
            ) : (
              <span style={{ display: 'inline-block' }}>{text}</span>
            )}
          </span>
        </span>
      ))}
    </h1>
  );
}

// Home: the hero. The 3D stack and all motion are added by <HeroMotion /> (client).
export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true" />
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="badge" data-in="">
            <span className="badge__dot" aria-hidden="true" />
            {hero.badge}
          </p>
          <Headline />
          <p className="lede" data-in="">
            {hero.lede}
          </p>
          <div className="actions" data-in="">
            <Button href={hero.primary.href} arrow magnetic>
              {hero.primary.label}
            </Button>
            <Button href={hero.secondary.href} variant="ghost">
              {hero.secondary.label}
            </Button>
          </div>
          <dl className="hero__facts" data-in="">
            {hero.facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="hero__stage" aria-label={hero.stageLabel}>
          <div className="stage__orbit" aria-hidden="true">
            <i />
            <i />
          </div>
          <canvas className="stage__canvas" id="hero-stack" aria-hidden="true" />
          <div className="float float--a" aria-hidden="true">
            <span className="float__pulse" />
            <span>
              <b>AI agent</b> · running
            </span>
          </div>
          <div className="float float--b" aria-hidden="true">
            <span className="float__label mono">Just now</span>
            <span className="float__feed">
              <span>{hero.feed[0]}</span>
            </span>
          </div>
          <div className="stage__labels" aria-hidden="true">
            {hero.layers.map((layer, i) => (
              <div className="tag" data-layer={i} key={layer.name}>
                <b>{layer.name}</b>
                <span>{layer.detail}</span>
              </div>
            ))}
          </div>
          <p className="stage__hint mono" aria-hidden="true">
            Hover a layer
          </p>
          <div className="stage__fallback" aria-hidden="true">
            <span>Interface</span>
            <span>AI agents</span>
            <span>Data &amp; integrations</span>
          </div>
        </figure>
      </div>

      <div className="wrap">
        <div className="logos" aria-label="Clients">
          <p className="logos__label mono">{hero.logosLabel}</p>
          <div className="logos__track" data-marquee="">
            <ul>
              {hero.logos.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
            <ul aria-hidden="true">
              {hero.logos.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <HeroMotion />
    </section>
  );
}
