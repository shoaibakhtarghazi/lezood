import Image from 'next/image';
import { work } from '@/data/home';
import { featuredProjects } from '@/data/projects';
import SectionHead from '@/components/ui/SectionHead';
import Icon from '@/components/ui/Icons';
import CaseMotion from './CaseMotion';

function Case({ project, index, total }) {
  const count = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  return (
    <article className="case" style={{ '--brand': project.brand }}>
      <div className="case__bar" aria-hidden="true">
        <span className="case__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="case__url mono">
          <Icon name="lock" />
          {project.domain}
        </span>
        <ul className="case__chips" aria-label="Tech stack">
          {project.chips.map((chip) => (
            <li key={chip}>{chip}</li>
          ))}
        </ul>
        <span className="case__live mono">
          <span />
          Live
        </span>
        <span className="case__count mono">{count}</span>
      </div>

      <a
        className="case__media"
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        data-cursor=""
      >
        <Image
          src={project.image}
          alt=""
          sizes="(min-width: 1240px) 1200px, 96vw"
          placeholder="empty"
        />
      </a>

      <div className="case__panel">
        <div className="case__who">
          <span className="case__mono" aria-hidden="true">
            {project.name[0]}
          </span>
          <div>
            <h3>{project.name}</h3>
            <p className="mono case__meta">{project.meta}</p>
          </div>
          <p className="case__lede">{project.lede}</p>
        </div>
        <dl className="case__facts">
          {project.facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <a className="case__btn" href={project.url} target="_blank" rel="noopener noreferrer">
          View live site <span aria-hidden="true">↗</span>
          <span className="sr"> — {project.domain} (opens in new tab)</span>
        </a>
      </div>
    </article>
  );
}

// Home: selected work as browser-frame cards that stack on top of each other while scrolling.
export default function Work() {
  return (
    <section className="sec sec--work" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <SectionHead
          id="work-title"
          eyebrow={work.eyebrow}
          title={
            <>
              Shipped, live and <em>earning</em>.
            </>
          }
          action={work.action}
        />
        <div className="cases">
          {featuredProjects.map((project, index) => (
            <Case
              key={project.id}
              project={project}
              index={index}
              total={featuredProjects.length}
            />
          ))}
        </div>
        <CaseMotion />
      </div>
    </section>
  );
}
