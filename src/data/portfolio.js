// Content for the Portfolio page (copied from the current lezood.com/portfolio).
// Edit text here, not inside the components.
//
// To add a screenshot: put it in src/assets/projects/, import it below and set `image`.
// Projects without one get a plain branded panel.
// `categories` decides which filter buttons a project shows under (a project can be in several).
// `brand` is an "r, g, b" triple for the card glow.
import governata from '@/assets/projects/governata.jpg';
import akru from '@/assets/projects/akru.jpg';
import hugabu from '@/assets/projects/hugabu.jpg';

export const portfolioPage = {
  eyebrow: 'Proven Craftsmanship · Mission-Critical Builds',
  lede: 'A showcase of enterprise-grade products built for industry leaders across healthcare, commerce, SaaS, and technology — shipped on time, built to last.',
  description:
    'Selected work from Lezood: SaaS platforms, e-commerce storefronts, clinical systems and web apps shipped for founders and industry leaders.',
  stats: [
    ['18+', 'Shipped Builds'],
    ['99.8%', 'Production Uptime SLA'],
    ['<400ms', 'Median Edge Latency'],
    ['100%', 'Code & IP Ownership'],
  ],
};

export const portfolioFilters = [
  { key: 'all', label: 'All' },
  { key: 'web', label: 'Web Apps' },
  { key: 'ecommerce', label: 'E-commerce' },
  { key: 'saas', label: 'SaaS & Cloud' },
  { key: 'clinical', label: 'Clinical & Medical' },
  { key: 'erp', label: 'Enterprise ERP' },
];

export const portfolioProjects = [
  {
    id: 'pharmacare',
    name: 'PharmaCare',
    domain: 'pharmacare.lzcure.com',
    badge: 'Lezood Product',
    label: 'Pharmacy SaaS',
    categories: ['saas', 'clinical', 'erp'],
    brand: '61, 220, 151',
    description:
      'Our multi-tenant SaaS for pharmacies in Pakistan. It covers catalog, batch and expiry-tracked inventory, purchasing, suppliers, customers, finance, staff and reports, plus a counter billing PWA that keeps working offline and syncs later, a public stock-check website with demand requests, and a super admin for plans and subscriptions.',
    tags: ['Next.js', 'NestJS', 'PostgreSQL', 'PWA', 'Offline Sync'],
  },
  {
    id: 'hostel',
    name: 'Lezood Hostel Manager',
    domain: 'hostel.lezood.com',
    badge: 'Lezood Product',
    label: 'Hostel Management SaaS',
    categories: ['saas', 'erp'],
    brand: '110, 140, 255',
    description:
      'Our multi-tenant SaaS that replaces hostel registers with one digital system: live bed availability, automatic monthly rent, payment verification, deposits, complaints and notices, a resident and guardian portal, and a public website for each hostel. Fully bilingual in English and Urdu (RTL).',
    tags: ['Next.js', 'NestJS', 'PostgreSQL', 'Redis', 'i18n'],
  },
  {
    id: 'clinic-rx',
    name: 'Clinic Rx',
    domain: 'dp.lzcure.com',
    badge: 'Lezood Product',
    label: 'Clinic Management SaaS',
    categories: ['clinical', 'saas'],
    brand: '94, 200, 230',
    description:
      'Our subscription-based, multi-clinic PWA for private clinics in Pakistan. Doctors manage patients, visits and prescriptions with print-ready Rx, optional fee tracking and reports, a super admin panel, and a reliable offline workflow backed by encrypted on-device storage.',
    tags: ['React', 'Express', 'PostgreSQL', 'PWA', 'Offline-first'],
  },
  {
    id: 'governata',
    name: 'Governata',
    domain: 'governata.com',
    label: 'Data Governance',
    categories: ['saas'],
    brand: '110, 140, 255',
    image: governata,
    description:
      'Data governance tools that streamline processes, ensure compliance, and enhance data value and protection. I led front-end development, building scalable system designs and seamless user flows, and delivered a robust, intuitive interface with clean, performant code.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Radix UI'],
  },
  {
    id: 'akru',
    name: 'AKRU',
    domain: 'akru.com',
    label: 'Real Estate Investment',
    categories: ['web'],
    brand: '214, 170, 92',
    image: akru,
    description:
      'A platform that democratizes commercial real estate investing by simplifying access and giving investors and owners a seamless experience. I led back-end development: scalable Node.js server architecture, APIs for investor and owner interactions, secure handling of financial transactions, and optimized database structures.',
    tags: ['Node.js', 'JavaScript', 'MongoDB', 'Heroku', 'web3.js'],
  },
  {
    id: 'vorbit',
    name: 'Vorbit Metaverse',
    domain: 'algocoder.org',
    label: 'Metaverse Platform',
    categories: ['web'],
    brand: '170, 120, 255',
    description:
      'A virtual platform that empowers entrepreneurs and enterprises with innovative advertising, enhanced customer experiences, immersive learning environments, and secure transactions. I led full-stack development, including scalable architecture, an immersive React UI, interactive learning and training modules, and blockchain-backed transaction systems.',
    tags: ['React', 'Node.js', 'JavaScript', 'Ant Design', 'SCSS', 'web3.js'],
  },
  {
    id: 'nft',
    name: 'NFT Marketplace',
    domain: 'nft.vorbit.org',
    label: 'NFT Marketplace',
    categories: ['web'],
    brand: '240, 120, 180',
    description:
      "Vorbit's trading marketplace inside the Vorbit Metaverse, an immersive platform for NFT trading where companies can market and purchase virtual assets with privilege approvals. I led full-stack development, including NFT minting and trading modules, secure blockchain API integration, and a polished React interface.",
    tags: ['MongoDB', 'Express', 'React', 'Node.js', 'Ant Design', 'SCSS'],
  },
  {
    id: 'hugabu',
    name: 'Hugabu',
    domain: 'hugabu.com',
    badge: 'Live',
    label: 'Custom Product E-commerce',
    categories: ['ecommerce'],
    brand: '244, 167, 232',
    image: hugabu,
    description:
      'A custom plush pillow brand where customers upload a photo of a person or pet, see a free instant preview before paying, and receive a made-to-order pillow. We built the headless storefront and ordering experience, covering the upload-and-preview flow, product pages, cart, and checkout.',
    tags: ['Next.js', 'Shopify', 'Headless Commerce'],
  },
  {
    id: 'morning-wood',
    name: 'Morning Wood',
    domain: 'hellomorningwood.com',
    badge: 'Live',
    label: 'Food & Beverage E-commerce',
    categories: ['ecommerce'],
    brand: '230, 170, 80',
    description:
      'A direct-to-consumer storefront for a high-protein, organic granola brand. We built a bold, brand-led shopping experience with a product catalog, reviews, merch, FAQ, and cart, backed by Shopify for checkout and account management.',
    tags: ['Next.js', 'Shopify'],
  },
  {
    id: 'peptrail',
    name: 'Peptrail',
    domain: 'peptrail.com',
    badge: 'Live',
    label: 'Health Tracking App',
    categories: ['web'],
    brand: '110, 220, 200',
    description:
      'An invite-only progressive web app for tracking peptide protocols. It covers vial inventory, dose scheduling with titration and cycling, a reconstitution calculator, injection-site history, daily timeline, and nutrition and supplement logging, with secure cross-device sync and an admin area for invites and signups.',
    tags: ['Supabase', 'PWA', 'JavaScript'],
  },
  {
    id: 'castle',
    name: 'CASTLE Homeschool',
    domain: 'castlehomeschool.tech',
    badge: 'Live',
    label: 'Education',
    categories: ['web'],
    brand: '230, 200, 110',
    description: 'A web platform for CASTLE Homeschool.',
    tags: [],
  },
  {
    id: 'iyurek',
    name: 'iYUREK.ai',
    domain: 'iyurek.ai',
    badge: 'Live',
    label: 'AI Trading Intelligence',
    categories: ['web'],
    brand: '61, 220, 151',
    description:
      'An AI-driven market intelligence platform for stock, crypto, and forex traders. It brings real-time market data, technical indicators (RSI, Bollinger Bands, VWAP), sentiment tracking, trading signals, and alerts into one installable mobile-first app.',
    tags: ['PWA', 'Real-time Data', 'AI'],
  },
];

export const portfolioCta = {
  eyebrow: 'Working with ambitious industry leaders',
  text: 'Join our roster of high-growth companies. We engineer production systems that scale, perform, and ship on time — every time.',
  action: { label: 'Start Your Project', href: '/contact' },
  meta: ['18+ Projects Shipped', '99.8% Uptime SLA', 'Full IP Ownership'],
};
