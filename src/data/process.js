// Content for the home page Process section: four stages, each with a live demo.
// Edit text here, not inside the components.

export const process = {
  eyebrow: 'Process',
  hint: 'Pick a stage to see it in action.',
};

// `state` is the status label in the demo window's title bar.
export const stages = [
  {
    no: '01',
    name: 'Discovery call',
    when: 'Day 1',
    state: 'In discovery',
    kicker: 'Step 01 · Day 1 · 30 minutes',
    title: 'Discovery call',
    text: 'A call with a senior engineer — not a salesperson. We map the problem, the people who\'ll use it and what “done” looks like.',
    list: ['Problem & current workflow', 'Users and constraints', 'A shared definition of done'],
  },
  {
    no: '02',
    name: 'Scoped proposal',
    when: '+48 hours',
    state: 'Proposal sent',
    kicker: 'Step 02 · Within 48 hours',
    title: 'Scoped proposal',
    text: 'A written spec, the stack, a timeline split into sprints and one fixed price. No hourly surprises.',
    list: ['Scope & spec', 'Architecture & stack', 'Sprint plan with a fixed price'],
  },
  {
    no: '03',
    name: 'Sprints',
    when: '2-week cycles',
    state: 'Sprint in progress',
    kicker: 'Step 03 · Two-week cycles',
    title: 'Sprint execution',
    text: 'We build in two-week sprints. Every Friday you get a live staging link — progress you can click, not status emails.',
    list: ['Direct chat with the engineers', 'Staging link every Friday', 'Fixed price per sprint'],
  },
  {
    no: '04',
    name: 'Launch & handoff',
    when: 'Go-live',
    state: 'Live',
    kicker: 'Step 04 · Go-live',
    title: 'Launch & handoff',
    text: 'We deploy, document and hand over everything — code, infrastructure and IP. Then we stay on call for 30 days.',
    list: ['Production deploy & CI/CD', 'Docs and full IP transfer', '30 days on call'],
  },
];

export const demos = {
  call: {
    agenda: ['What\'s slowing the team down', 'Who uses it, and where', 'What “done” means'],
    bars: 24,
  },
  doc: {
    scopeWidth: '86%',
    sprintsWidth: '58%',
    stack: ['Next.js', 'Node', 'Postgres', 'LLM'],
    gantt: [
      ['0', '34%'],
      ['30%', '66%'],
      ['62%', '100%'],
    ],
    price: 'Fixed, per sprint',
  },
  board: {
    columns: ['To do', 'In progress', 'Done'],
    cards: [
      { tag: 'API', label: 'Invoice sync' },
      { tag: 'AI', label: 'Ticket triage agent' },
      { tag: 'UI', label: 'Ops dashboard' },
    ],
    sprints: ['Sprint 1', 'Sprint 2', 'Sprint 3'],
    fridays: ['31%', '64%', '97%'],
  },
  term: {
    lines: [
      ['', '$ deploy --env production'],
      ['ok', '✓ build completed'],
      ['ok', '✓ tests passed'],
      ['ok', '✓ migrations applied'],
      ['hi', '● live — app.yourcompany.com'],
    ],
    handoff: ['Docs', 'CI/CD', 'IP transfer', '30-day on-call'],
  },
};
