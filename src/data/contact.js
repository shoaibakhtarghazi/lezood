// Content for the Contact page (copied from the current lezood.com/contact).
// Edit text here, not inside the components. Email, WhatsApp and location live in data/site.js.
//
// TODO (client): the "Sprints Open for Q2" pill is copied from the old site and is out of date.

export const contactPage = {
  eyebrow: 'Start a Project · 24h Response Time',
  lede: "Tell us about your project and we'll get back to you within 24 hours. No sales decks — just a direct conversation with senior engineers.",
  description:
    'Tell us about your project. A senior engineer replies within 24 hours. Mutual NDA upfront, 100% code and IP ownership.',
  trust: [
    { icon: 'shieldCheck', label: '100% Code & IP Ownership' },
    { icon: 'shield', label: 'Mutual NDA Upfront' },
    { icon: 'terminal', label: 'Direct Senior Lead' },
    { icon: 'unlock', label: 'Zero Vendor Lock-in' },
  ],
};

// The "What do you need?" options. The first four match the ?service= links on the home page.
export const serviceOptions = [
  'AI development',
  'Custom software',
  'Product engineering',
  'Web app',
  'Not sure yet',
];

export const contactForm = {
  title: 'Project Inquiry',
  sub: 'Step directly into our engineering sprint queue',
  pill: 'Sprints Open for Q2',
  privacy: 'We respect your privacy. Zero spam. Mutual NDA sent immediately upon inquiry.',
};

export const contactSide = {
  whatsapp: {
    badge: 'Expedited Response · < 15m typical',
    title: 'Chat on WhatsApp',
    text: 'Fastest path to a real engineering conversation.',
    label: 'Start Engineering WhatsApp',
    message: 'Hi Lezood Team, I would like to discuss a new project',
  },
  inboxLabel: 'Direct Architect Inbox',
  locationLabel: 'Studio Location',
  locationNote: 'Available for Global Remote Projects',
};

export const contactBadges = [
  { icon: 'gauge', label: '24h Response SLA' },
  { icon: 'users', label: 'Senior Engineers Only' },
  { icon: 'shieldCheck', label: 'Mutual NDA First' },
];

// The "Start a Project" block at the bottom of the home page (copied from lezood.com).
export const homeContact = {
  eyebrow: 'Start a Project',
  lede: "Let's talk tech stack, scope, and timeline — no strings attached. You'll speak directly with a senior engineer, not a sales proxy.",
  assurances: [
    { icon: 'shield', label: 'Mutual NDA Signed Upfront' },
    { icon: 'clock', label: '24h Response SLA Guarantee' },
    { icon: 'terminal', label: '100% Repository & IP Ownership' },
  ],
  whatsapp: { label: 'Chat on WhatsApp', note: 'Replies < 15 mins' },
  formLabel: 'or submit brief',
  scopeLabel: 'Project Scope',
  scopePlaceholder: 'Select a service...',
  scopes: [
    'AI Development Services',
    'Custom Software Development',
    'Product Engineering Services',
    'Web App Development Services',
    'Other / Not Sure Yet',
  ],
  submit: 'Send Inquiry',
};
