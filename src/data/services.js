// Content for the Services page (copied from the current lezood.com/services).
// Edit text here, not inside the components.
//
// TODO (client): the panels below show numbers and claims (Lighthouse 99/100, <50ms, AES-256,
// 99.99% uptime, ~30% cost reduction, SOC2) exactly as on the old site. Check each is accurate.

export const servicesPage = {
  eyebrow: 'Capabilities & Expertise · High-Velocity Engineering',
  lede: 'End-to-end software engineering and bespoke digital architecture engineered for ambitious brands and scaling enterprises.',
  description:
    'End-to-end software engineering for ambitious brands: web apps, AI agents and automation, e-commerce, healthcare SaaS, custom platforms and technical consulting.',
  trust: [
    { icon: 'shieldCheck', label: '100% Code Ownership' },
    { icon: 'sync', label: 'Agile 2-Week Sprints' },
    { icon: 'rocket', label: 'Production-Ready CI/CD' },
    { icon: 'unlock', label: 'Zero Vendor Lock-in' },
  ],
};

// panel: the small "live status" card next to each service.
//   stat  = the big number (value optional) with its label
//   rows  = short status lines
export const serviceBlocks = [
  {
    id: 'web',
    icon: 'code',
    kicker: 'Custom High-Performance Web',
    title: 'Web Development & Modern Frontends',
    text: 'Next.js and React-based custom web applications engineered for extreme speed, fluid responsiveness, and hyper-engaging interactions across all device form factors.',
    points: [
      'Next.js App Router & Server Components orchestration',
      'Interactive micro-interactions & seamless screen transitions',
      'SEO architecture & Lighthouse 95+ performance profiles',
      'Tailwind CSS & enterprise-ready atomic design systems',
    ],
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    panel: {
      icon: 'gauge',
      stat: { value: '99/100', label: 'Lighthouse standard' },
      rows: ['Next.js hydration <50ms', 'Edge deployed'],
    },
  },
  {
    id: 'ai',
    icon: 'ai',
    kicker: 'Intelligent Automation',
    title: 'AI Development & Workflow Automation',
    text: 'Production-grade AI agents, RAG pipelines, LLM integrations, and end-to-end workflow automation systems built to run inside real business operations — not demos.',
    points: [
      'Custom AI agents with tool use, memory, and structured outputs',
      'RAG pipelines over private knowledge bases (vector + hybrid search)',
      'LLM integration across OpenAI, Anthropic, and open-source models',
      'Workflow automation that connects internal systems, APIs, and data sources',
    ],
    tags: ['LangChain', 'OpenAI API', 'Anthropic', 'Pinecone', 'Python'],
    panel: {
      icon: 'ai',
      stat: { label: 'Production AI systems' },
      rows: ['RAG pipeline active', 'LLM tool use'],
    },
  },
  {
    id: 'ecommerce',
    icon: 'cart',
    kicker: 'High-Conversion Commerce',
    title: 'E-commerce Solutions & Headless Stores',
    text: 'Custom storefronts and headless commerce ecosystems built to maximize conversion, manage ultra-high flash volume, and scale globally without architectural friction.',
    points: [
      'Headless Shopify Plus & bespoke API commerce storefronts',
      'Stripe, Adyen & localized multi-currency payment pipelines',
      'Real-time inventory locks & ERP bi-directional sync',
      'Sub-second instantaneous checkout flow architecture',
    ],
    tags: ['Shopify Plus', 'Headless API', 'Stripe API', 'GraphQL'],
    panel: {
      icon: 'timer',
      stat: { value: '<400ms', label: 'Target checkout' },
      rows: ['Stripe multi-currency'],
    },
  },
  {
    id: 'healthcare',
    icon: 'medical',
    kicker: 'HIPAA-Compliant Healthcare SaaS',
    title: 'Dental & Medical Clinical Systems',
    text: 'Specialized multi-tenant clinic management systems, secure patient portals, and automated healthcare workflow tools engineered strictly to federal data privacy standards.',
    points: [
      'HIPAA-compliant end-to-end encrypted storage & transit',
      'EHR / EMR interoperability & automated chair scheduling',
      'Automated multi-channel patient reminders (SMS, WhatsApp, Email)',
      'Low-latency WebRTC telehealth & e-prescriptions',
    ],
    tags: ['HIPAA Cloud', 'EHR Sync', 'WebRTC', 'PostgreSQL'],
    panel: {
      icon: 'shield',
      stat: { label: 'AES-256 GCM encrypted' },
      rows: ['Clinic telemetry active'],
    },
  },
  {
    id: 'saas',
    icon: 'layers',
    kicker: 'Enterprise Automation',
    title: 'Custom SaaS, ERP & CRM Platforms',
    text: 'Scalable business automation platforms, internal operations cockpits, multi-tenant architectures, and high-throughput backend message pipelines built to consolidate fragmented workflows.',
    points: [
      'Multi-tenant role-based access control (RBAC) & SSO integration',
      'Custom billing engine & dynamic subscription tier metering',
      'Automated compliance reporting & immutable audit log trails',
      'High-throughput REST & gRPC asynchronous microservices',
    ],
    tags: ['Microservices', 'AWS / GCP', 'Docker', 'Node / Python'],
    panel: {
      icon: 'cloud',
      stat: { value: '99.99%', label: 'Architecture SLA: uptime' },
      rows: ['Multi-tenant RBAC'],
    },
  },
  {
    id: 'consulting',
    icon: 'terminal',
    kicker: 'Technical Advisory',
    title: 'Consulting, Audit & Architecture',
    text: 'Senior technical advisory, comprehensive system audits, cloud modernization, and software architecture blueprinting for technical founders and enterprise engineering leadership teams.',
    points: [
      'System architecture & database schema bottleneck reviews',
      'Cloud cost optimization & serverless migration blueprints',
      'Security & compliance vulnerability threat-surface audits',
      'Tech stack selection & milestone velocity roadmapping',
    ],
    tags: ['System Design', 'Cloud Audits', 'DevOps', 'Security'],
    panel: {
      icon: 'trendDown',
      stat: { value: '~30%', label: 'Infra cost reduction' },
      rows: ['OWASP audit running', 'SOC2 mapped'],
    },
  },
];

export const methodology = {
  eyebrow: 'Our Methodology',
  sub: 'From initial technical discovery to production deployment in structured, transparent sprints.',
  steps: [
    {
      no: '01',
      label: 'Sprint 0',
      title: 'Consultation',
      text: 'Deep dive into architectural requirements, technical feasibility, security constraints, and product objectives.',
    },
    {
      no: '02',
      label: 'Blueprinting',
      title: 'Proposal & Specs',
      text: 'Granular scope definition, technology selection, milestone timeline roadmapping, and fixed, transparent pricing.',
    },
    {
      no: '03',
      label: 'Execution',
      title: 'Agile Build',
      text: 'Bi-weekly rapid development cycles with continuous staging previews, automated tests, and async video demos.',
    },
    {
      no: '04',
      label: 'Launch',
      title: 'Delivery & Handover',
      text: 'QA validation, blue-green zero-downtime deployment, code documentation handover, and SLA-backed ongoing support.',
    },
  ],
};

export const servicesCta = {
  eyebrow: 'Schedule a Consultation',
  text: "Let's discuss your technical roadmap, stack constraints, and architectural requirements.",
  primary: { label: 'Book a Discovery Call', href: '/contact' },
  secondary: { label: 'Start a project', href: '/contact' },
};
