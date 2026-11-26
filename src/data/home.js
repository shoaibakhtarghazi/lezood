// Content for the home page. Edit text here, not inside the components.
// "Discuss ..." links open the contact page with the service preselected (?service=...).

export const services = {
  eyebrow: 'Services',
  sub: "Pick the one closest to your problem. Not sure? That's what the discovery call is for.",
  items: [
    {
      id: 'ai',
      icon: 'ai',
      kicker: '01 · AI development',
      title: 'Agents that read, decide and act.',
      text: 'AI agents and automations wired into your CRM, inbox, docs and databases — so repetitive work runs itself and your team handles the exceptions.',
      tags: ['AI agents', 'RAG on your data', 'Automation'],
      cta: 'Discuss an AI project',
      service: 'AI development',
      visualFirst: false,
    },
    {
      id: 'sw',
      icon: 'software',
      kicker: '02 · Custom software',
      title: 'Internal tools your team wants to use.',
      text: 'Dashboards and portals that replace spreadsheets and copy-paste.',
      cta: 'Discuss a tool',
      service: 'Custom software',
      visualFirst: true,
    },
    {
      id: 'pe',
      icon: 'product',
      kicker: '03 · Product engineering',
      title: 'SaaS from first spec to scale.',
      text: 'Architecture, build, launch and the cloud infrastructure behind it.',
      cta: 'Discuss a product',
      service: 'Product engineering',
      visualFirst: true,
    },
    {
      id: 'web',
      icon: 'web',
      kicker: '04 · Web apps',
      title: 'Fast, accessible, headless.',
      text: 'Web apps and storefronts on Next.js, React and the commerce stack that fits.',
      cta: 'Discuss a web app',
      service: 'Web app',
      visualFirst: true,
    },
  ],
};

export const work = {
  eyebrow: 'Selected work',
  action: { href: '/contact', label: 'Start your project' },
};
