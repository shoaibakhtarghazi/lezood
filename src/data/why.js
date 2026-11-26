// Content for the home page: "Why Lezood", client quotes and the FAQ.
// Edit text here, not inside the components.

export const why = {
  eyebrow: 'Why Lezood',
  us: {
    title: 'Lezood',
    points: [
      'Senior engineers only',
      'You talk to the engineers, directly',
      'Fixed price per sprint',
      'Live staging link every Friday',
      'Code & IP yours from day one',
      '30 days on call after launch',
    ],
  },
  them: {
    title: 'Typical agency',
    points: [
      'Mixed, junior-heavy teams',
      'Everything goes through an account manager',
      'Open-ended hourly billing',
      'Weekly status emails',
      'IP transferred at the end',
      'Support needs a new contract',
    ],
  },
  // end = the number to count up to, suffix and decimals are added while counting
  stats: [
    { end: 40, suffix: '+', decimals: 0, label: 'Clients served' },
    { end: 50, suffix: '+', decimals: 0, label: 'Production launches' },
    { end: 99.8, suffix: '%', decimals: 1, label: 'Delivered on time' },
    { end: 48, suffix: 'h', decimals: 0, label: 'To a fixed-price proposal' },
  ],
};

// TODO (client): confirm each quote, name and company is approved; add photos + company links.
export const voices = {
  eyebrow: 'Clients',
  quotes: [
    {
      text: 'Lezood delivered a fully HIPAA-compliant dental portal in six weeks. Code quality and communication were exceptional.',
      initials: 'RA',
      name: 'Dr. Rami Al-Shaikh',
      role: 'Founder, OrthoCloud',
    },
    {
      text: 'They rebuilt our entire checkout in one sprint and cut cart abandonment by 34%. Direct engineer access made all the difference.',
      initials: 'SL',
      name: 'Sophie Laurent',
      role: 'CEO, Aura Luxury',
    },
    {
      text: 'ApexFlow went from concept to production in under ten weeks, on an architecture that handles 50k concurrent users.',
      initials: 'MV',
      name: 'Marcus Venn',
      role: 'CTO, ApexFlow AI',
    },
  ],
};

export const faq = {
  eyebrow: 'FAQ',
  items: [
    {
      question: 'What does Lezood do?',
      answer:
        'We design and build AI agents, workflow automation, internal tools, SaaS products and web applications — from the first spec through launch and support.',
    },
    {
      question: 'What kinds of businesses do you work with?',
      answer:
        'Founders building a first product, scale-ups adding AI or removing manual work, and established companies modernising internal tools. Recent work spans data governance, real estate investing and e-commerce.',
    },
    {
      question: 'Do you build AI agents and workflow automation?',
      answer:
        'Yes. Agents that read and act on your data, automations between the tools you already use, and copilots for your team — using the models and hosting that fit your security requirements.',
    },
    {
      question: 'Do you only work on new products?',
      answer:
        'No. We also take over existing codebases for audits, refactors, new features and performance work.',
    },
    {
      question: 'Can you work with our internal team?',
      answer:
        'Yes. We can join your repo, stand-ups and tools as an embedded squad, or own a self-contained part of the product end to end.',
    },
    {
      question: 'Do I own the code and IP?',
      answer:
        'Yes, from day one. Repositories live in your accounts, and we sign a mutual NDA before you share anything.',
    },
    {
      question: 'How quickly can you start?',
      answer:
        "Book a discovery call this week. You'll have a fixed-price proposal within 48 hours of it, and the first sprint starts as soon as it's signed.",
    },
  ],
};
