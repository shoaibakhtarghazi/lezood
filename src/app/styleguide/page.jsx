import { notFound } from 'next/navigation';
import Button from '@/components/ui/Button';
import Icon, { iconNames } from '@/components/ui/Icons';
import SectionHead from '@/components/ui/SectionHead';
import SpotlightCard from '@/components/ui/SpotlightCard';
import Reveal from '@/components/ui/Reveal';
import Accordion from '@/components/ui/Accordion';

export const metadata = { title: 'Styleguide', robots: { index: false, follow: false } };

const faq = [
  { question: 'What is this page?', answer: 'A development-only showcase of every UI component.' },
  { question: 'Is it public?', answer: 'No. In production this route returns a 404.' },
  {
    question: 'Can several answers be open?',
    answer: 'Yes. Each item opens and closes on its own.',
  },
];

export default function StyleguidePage() {
  // Development-only page: the production build serves a 404 for it.
  if (process.env.NODE_ENV === 'production') notFound();

  return (
    <div className="wrap" style={{ paddingBlock: '140px 80px' }}>
      <SectionHead
        id="sg-title"
        eyebrow="Styleguide · development only"
        title={
          <>
            Every component, <em>in one place</em>
          </>
        }
        sub="Use this page to check a component before using it in a real page."
      />

      <h3 className="h3" style={{ marginBlock: '48px 16px' }}>
        Buttons
      </h3>
      <div className="actions" data-testid="buttons">
        <Button href="/services" arrow>
          Accent with arrow
        </Button>
        <Button href="/portfolio" variant="ghost">
          Ghost
        </Button>
        <Button href="/contact" size="sm">
          Small
        </Button>
        <Button href="https://example.com" variant="ghost">
          External link
        </Button>
        <Button href="mailto:hello@lezood.com" variant="ghost">
          Email
        </Button>
        <Button>Real button</Button>
        <Button type="submit" arrow>
          Submit
        </Button>
        <Button href="/contact" magnetic arrow>
          Magnetic
        </Button>
      </div>

      <h3 className="h3" style={{ marginBlock: '48px 16px' }}>
        Icons
      </h3>
      <div className="actions" data-testid="icons">
        {iconNames.map((name) => (
          <span key={name} className="badge" title={name}>
            <Icon name={name} width="18" height="18" /> {name}
          </span>
        ))}
      </div>

      <SectionHead
        eyebrow="Section head"
        title={
          <>
            With a link on <em>the right</em>
          </>
        }
        action={{ href: '/contact', label: 'Start your project' }}
      />

      <h3 className="h3" style={{ marginBlock: '48px 16px' }}>
        Spotlight cards and cursor chip
      </h3>
      <div className="bento" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <SpotlightCard className="card" data-testid="spot">
          <div className="card__text">
            <p className="card__kicker mono">Spotlight</p>
            <h3>Move the pointer over this card.</h3>
            <p>The border glow follows the pointer.</p>
          </div>
        </SpotlightCard>
        <SpotlightCard className="card" data-cursor="" data-testid="cursor">
          <div className="card__text">
            <p className="card__kicker mono">Cursor chip</p>
            <h3>A chip follows the pointer here.</h3>
            <p>Used on the project screenshots.</p>
          </div>
        </SpotlightCard>
      </div>

      <h3 className="h3" style={{ marginBlock: '48px 16px' }}>
        Accordion
      </h3>
      <Accordion items={faq} data-testid="accordion" />

      <h3 className="h3" style={{ marginBlock: '48px 16px' }}>
        Scroll reveal
      </h3>
      <div style={{ height: '70vh' }} />
      <div className="bento" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {['One', 'Two', 'Three'].map((label) => (
          <Reveal key={label} className="card" data-testid="reveal">
            <div className="card__text">
              <p className="card__kicker mono">Reveal {label}</p>
              <h3>Fades and rises in.</h3>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}