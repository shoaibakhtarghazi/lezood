import fs from 'node:fs';
import path from 'node:path';
import '@/styles/sections/services-page.css'; // shared page hero (.sv-hero) and closing card (.sv-cta)
import '@/styles/sections/portfolio-page.css';
import {
  portfolioPage,
  portfolioFilters,
  portfolioProjects,
  portfolioCta,
} from '@/data/portfolio';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import PortfolioGrid from '@/components/sections/portfolio/PortfolioGrid';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Portfolio',
  description: portfolioPage.description,
  path: '/portfolio',
});

// Screenshots can simply be dropped into public/images/projects/ and named after the project id
// (for example pharmacare.jpg, hostel.png, clinic-rx.webp). The ids are in src/data/portfolio.js.
// A project with an `image` set there (the three imported ones) keeps it.
const SCREENSHOT_TYPES = ['jpg', 'jpeg', 'png', 'webp'];

function withScreenshots(projects) {
  const folder = path.join(process.cwd(), 'public', 'images', 'projects');
  return projects.map((project) => {
    if (project.image) return project;
    const type = SCREENSHOT_TYPES.find((ext) =>
      fs.existsSync(path.join(folder, `${project.id}.${ext}`))
    );
    return type ? { ...project, image: `/images/projects/${project.id}.${type}` } : project;
  });
}

export default function PortfolioPage() {
  const projects = withScreenshots(portfolioProjects);

  return (
    <>
      <section className="sv-hero" aria-labelledby="portfolio-title">
        <div className="wrap sv-hero__inner" data-reveal="">
          <p className="eyebrow mono">{portfolioPage.eyebrow}</p>
          <h1 id="portfolio-title" className="h1">
            Engineered with Precision: <em>Our Work</em>
          </h1>
          <p className="lede">{portfolioPage.lede}</p>
        </div>
      </section>

      <section className="sec" aria-label="Track record">
        <div className="wrap">
          <div className="stats">
            {portfolioPage.stats.map(([value, label]) => (
              <Reveal className="stat" key={label}>
                <b>{value}</b>
                <span>{label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" aria-label="Projects">
        <div className="wrap">
          <PortfolioGrid projects={projects} filters={portfolioFilters} />
        </div>
      </section>

      <section className="sec" aria-labelledby="portfolio-cta-title">
        <div className="wrap">
          <div className="sv-cta" data-reveal="">
            <p className="eyebrow mono">{portfolioCta.eyebrow}</p>
            <h2 id="portfolio-cta-title" className="h2">
              Ready to be our <em>next success story</em>?
            </h2>
            <p className="sv-cta__text">{portfolioCta.text}</p>
            <div className="sv-cta__actions">
              <Button href={portfolioCta.action.href} arrow magnetic>
                {portfolioCta.action.label}
              </Button>
            </div>
            <p className="pf-meta mono">{portfolioCta.meta.join(' · ')}</p>
          </div>
        </div>
      </section>
    </>
  );
}
