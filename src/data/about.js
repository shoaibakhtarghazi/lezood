// Content for the About page (copied from the current lezood.com/about).
// Edit text here, not inside the components.
//
// TODO (client): "5 specialist engineers", "99.8% shipped on-time", "Staff L6 / L5-L6" and the
// "1-2 engagements per quarter" line are copied from the old site. Check they are accurate.
// Team: roles only, until there are real names and photos.

export const aboutPage = {
  eyebrow: 'Engineering With Integrity · Mission-Driven Craft',
  lede: 'Lezood eliminates traditional agency bloat, bureaucracy, and endless telephone games. You get a compact, senior-only collective that thinks in systems, ships with discipline, and treats your product as if it were their own.',
  description:
    "Learn about Lezood's mission, engineering philosophy, and the specialist team behind precision-crafted digital products.",
  stats: [
    ['5', 'Specialist Engineers'],
    ['100%', 'Code & IP Ownership'],
    ['Zero', 'Junior Overhead'],
    ['99.8%', 'Shipped On-Time'],
  ],
};

export const philosophy = {
  eyebrow: 'The Lezood Philosophy',
  quote:
    "Share your idea. We'll engineer it with surgical fidelity — not a prototype, not a template, but a production system you truly own.",
  paragraphs: [
    "We started Lezood because we were tired of agencies that pad teams with juniors, bury communication in layers of management, and hand you a codebase you can't extend without their help.",
    'Every engagement is senior-led from kick-off to deployment. You get direct access to the engineers writing the code — and full ownership of everything they produce.',
  ],
  pillars: [
    {
      icon: 'code',
      title: 'Code as Craft',
      text: 'Every module, every abstraction, every data contract is crafted for long-term durability — not just to ship a ticket.',
    },
    {
      icon: 'shieldCheck',
      title: 'Radical Transparency',
      text: 'Full IP handover, zero lock-in, and an open book on architecture decisions. You own what we build — always.',
    },
    {
      icon: 'hub',
      title: 'Built for Concurrency & Scale',
      text: 'From event-driven microservices to edge-deployed frontends, we architect systems that perform under real-world load.',
    },
  ],
  // The small "engineering core" card next to the philosophy text
  core: {
    path: 'lezood-core://v4.2-prod',
    status: 'Healthy',
    chips: [
      { icon: 'layers', label: 'Staff L6 Architecture', note: '0ms drift' },
      { icon: 'shield', label: 'OWASP Compliant' },
      { icon: 'chip', label: 'Zero Bloat Architecture' },
    ],
  },
};

export const whyLezood = {
  eyebrow: 'Why Lezood',
  sub: 'Five senior engineers. One shared standard. No account managers, no junior shadows, no billable-hour theatrics.',
  items: [
    {
      icon: 'key',
      title: 'End-to-End Ownership',
      text: 'From architecture to CI/CD to post-launch support — one accountable team, no hand-offs, no blame diffusion.',
      tag: 'Direct IP Handover',
    },
    {
      icon: 'terminal',
      title: 'Modern Tech Stack',
      text: 'Next.js, TypeScript, FastAPI, PostgreSQL, and AWS Cloud Native — no legacy bloat, no opinionated lock-in.',
      tag: 'Zero Technical Debt',
    },
    {
      icon: 'forum',
      title: 'Direct Senior Access',
      text: 'You talk to the engineer building your feature — not an account manager reading notes from a standup.',
      tag: 'Engineer-to-Engineer',
    },
    {
      icon: 'bolt',
      title: 'Rapid Turnaround',
      text: 'Bi-weekly deployment cadence with async daily updates. Momentum is a feature we ship by default.',
      tag: 'Bi-weekly Deployment',
    },
  ],
};

export const collective = {
  eyebrow: 'The Collective',
  sub: 'No juniors. No hand-holding. Every engineer on your project is a senior specialist who owns their domain end-to-end.',
  badge: 'All Senior L5/L6 Specialists',
  roles: [
    {
      icon: 'cloud',
      kicker: 'Core Arch',
      title: 'Staff Systems & Cloud Architect',
      text: 'Distributed systems design, cloud-native infrastructure, and high-availability architecture for production workloads at scale.',
      tags: ['AWS', 'Kubernetes', 'Kafka'],
    },
    {
      icon: 'database',
      kicker: 'Application',
      title: 'Senior Full-Stack Lead',
      text: 'End-to-end feature delivery across React/Next.js frontends, Python/FastAPI microservices, and relational data layers.',
      tags: ['Next.js', 'PostgreSQL', 'FastAPI'],
    },
    {
      icon: 'brush',
      kicker: 'Design Tech',
      title: 'Staff Frontend & UI Systems Lead',
      text: 'Component architecture, design-system engineering, animation, and pixel-perfect fidelity from Figma to production.',
      tags: ['Tailwind CSS', 'Design Systems', 'Canvas/WebGL'],
    },
    {
      icon: 'medical',
      kicker: 'Vertical SaaS',
      title: 'Healthcare & SaaS Solutions Architect',
      text: 'Regulated-industry product development: HIPAA-compliant data pipelines, clinical interoperability, and multi-tenant RBAC.',
      tags: ['HIPAA', 'FHIR/HL7', 'RBAC'],
    },
    {
      icon: 'lock',
      kicker: 'Reliability',
      title: 'DevSecOps & Quality Engineering Lead',
      text: 'CI/CD pipeline architecture, security scanning, containerisation, and end-to-end test coverage that actually blocks regressions.',
      tags: ['GitHub Actions', 'OWASP', 'Docker', 'Playwright'],
    },
  ],
};

export const arsenal = {
  title: 'Primary Engineering Arsenal',
  items: [
    'Next.js',
    'TypeScript',
    'Python/FastAPI',
    'PostgreSQL',
    'AWS Cloud Native',
    'Docker & K8s',
    'Redis Cache',
    'Apache Kafka',
    'Tailwind CSS',
    'AI / LLM Integration',
  ],
};

export const aboutCta = {
  eyebrow: 'Limited Slots — 1–2 Engagements Open Per Quarter',
  text: "One conversation is all it takes to know if we're the right fit. Tell us what you're building — we'll tell you exactly how we'd approach it, with no sales pitch attached.",
  primary: { label: 'Schedule a Consultation', href: '/contact' },
  secondary: { label: 'Explore Our Work', href: '/portfolio' },
  meta: ['24h Response SLA', 'Direct Architect Access', 'Mutual NDA Signed Upfront'],
};
