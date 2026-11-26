import SpotlightCard from '@/components/ui/SpotlightCard';
import ServiceIcon from './ServiceIcon';

// One service: the description on one side, a small "live status" panel on the other.
// Every second block is mirrored (`flip`).
export default function ServiceBlock({ service, flip }) {
  const { id, icon, kicker, title, text, points, tags, panel } = service;
  const headingId = `svc-${id}`;

  return (
    <SpotlightCard
      as="article"
      id={id}
      className={`sv-block${flip ? ' sv-block--flip' : ''}`}
      aria-labelledby={headingId}
    >
      <div className="sv-block__text">
        <p className="sv-kicker mono">
          <ServiceIcon name={icon} />
          {kicker}
        </p>
        <h2 id={headingId} className="sv-title">
          {title}
        </h2>
        <p className="sv-text">{text}</p>
        <ul className="sv-points">
          {points.map((point) => (
            <li key={point}>
              <ServiceIcon name="check" />
              {point}
            </li>
          ))}
        </ul>
        <ul className="sv-tags" aria-label="Technologies">
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>

      <div className="sv-panel" aria-hidden="true">
        <div className="sv-panel__head mono">
          <span className="sv-panel__icon">
            <ServiceIcon name={panel.icon} />
          </span>
          {panel.stat.label}
        </div>
        {panel.stat.value && <p className="sv-panel__value">{panel.stat.value}</p>}
        <ul className="sv-panel__rows">
          {panel.rows.map((row) => (
            <li key={row} className="mono">
              <span className="sv-dot" />
              {row}
            </li>
          ))}
        </ul>
      </div>
    </SpotlightCard>
  );
}
