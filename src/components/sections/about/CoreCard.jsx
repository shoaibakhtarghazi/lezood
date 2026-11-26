import LogoMark from '@/components/ui/LogoMark';
import ServiceIcon from '@/components/sections/services/ServiceIcon';

// The decorative "engineering core" card next to the philosophy text: a glowing logo in slowly
// turning rings, with three status chips around it. Pure CSS motion (see about-page.css).
export default function CoreCard({ core }) {
  return (
    <div className="ab-core" aria-hidden="true">
      <div className="ab-core__bar mono">
        <span className="ab-core__path">{core.path}</span>
        <span className="ab-core__status">
          <span className="sv-dot" />
          {core.status}
        </span>
      </div>
      <div className="ab-core__stage">
        <span className="ab-core__ring ab-core__ring--1" />
        <span className="ab-core__ring ab-core__ring--2" />
        <span className="ab-core__ring ab-core__ring--3" />
        <span className="ab-core__logo">
          <LogoMark />
        </span>
        {core.chips.map((chip, i) => (
          <span className={`ab-core__chip ab-core__chip--${i + 1}`} key={chip.label}>
            <ServiceIcon name={chip.icon} />
            <span>
              {chip.label}
              {chip.note && <em className="mono">{chip.note}</em>}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
