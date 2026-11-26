// Content for the home page hero. Edit text here, not inside the components.

export const hero = {
  badge: 'Senior engineers only · Proposal in 48h',
  // The headline is split into words so each can rise into view. `em` words get the green serif.
  // The last two words are joined with a non-breaking space so "business." never sits alone.
  title: [
    { text: 'AI' },
    { text: 'systems' },
    { text: '&' },
    { text: 'software,' },
    { text: 'engineered', em: true },
    { text: 'to' },
    { text: 'run' },
    { text: 'your\u00a0business.' },
  ],
  lede: 'We design and build AI agents, workflow automation, internal tools and SaaS products — in fixed-price, two-week sprints.',
  primary: { label: 'Book a discovery call', href: '/contact' },
  secondary: { label: 'See our work', href: '#work' },
  // Keep these in step with the numbers in data/why.js
  facts: [
    ['Clients', '40+'],
    ['Launches', '50+'],
    ['Code & IP', '100% yours'],
  ],
  stageLabel:
    'Diagram: the three layers we build — interface, AI agents, and data and integrations',
  // Order = bottom layer first (this is the order the 3D scene reports hovers in)
  layers: [
    { name: 'Data & integrations', detail: 'CRM · ERP · email · docs' },
    { name: 'AI agents', detail: 'Read, decide, act' },
    { name: 'Interface', detail: 'Dashboards & portals' },
  ],
  feed: [
    'Invoice #4821 reconciled',
    'Lead scored 92 / 100',
    'Ticket resolved in 38s',
    'Weekly KPI report sent',
    'Contract summarised · 12 pp',
    'Refund approved under policy',
  ],
  logosLabel: 'Trusted by teams at',
  logos: ['Governata', 'AKRU', 'Hugabu', 'Morning Wood', 'Barret Media', 'iYUREK.ai'],
};
