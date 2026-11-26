// Featured projects (home page). The portfolio page will get the full list later.
// `brand` is an "r, g, b" triple used for the card glow.
import governata from '@/assets/projects/governata.jpg';
import akru from '@/assets/projects/akru.jpg';
import hugabu from '@/assets/projects/hugabu.jpg';

export const featuredProjects = [
  {
    id: 'governata',
    name: 'Governata',
    domain: 'governata.com',
    url: 'https://governata.com',
    brand: '110, 140, 255',
    image: governata,
    chips: ['React', 'TypeScript', 'Tailwind'],
    meta: 'Data governance · Saudi Arabia',
    lede: 'Data governance software that keeps definitions, compliance and ownership in one place.',
    facts: [
      ['Role', 'Front-end lead'],
      ['Scope', 'Architecture, UI system, user flows'],
      ['Market', 'Enterprise · AR & EN'],
    ],
  },
  {
    id: 'akru',
    name: 'AKRU',
    domain: 'akru.com',
    url: 'https://akru.com',
    brand: '214, 170, 92',
    image: akru,
    chips: ['Node.js', 'MongoDB', 'Payments'],
    meta: 'Real estate investing · Fintech',
    lede: 'Opening commercial real estate investing to everyday investors and owners.',
    facts: [
      ['Role', 'Back-end lead'],
      ['Scope', 'Node.js architecture, APIs, secure transactions'],
      ['Market', 'Fintech · real estate'],
    ],
  },
  {
    id: 'hugabu',
    name: 'Hugabu',
    domain: 'hugabu.com',
    url: 'https://hugabu.com',
    brand: '244, 167, 232',
    image: hugabu,
    chips: ['Next.js', 'Shopify', 'Headless'],
    meta: 'E-commerce · Made to order',
    lede: 'Custom plush pillows from a photo — upload, instant preview, order.',
    facts: [
      ['Role', 'Full build'],
      ['Scope', 'Headless storefront, upload & preview, checkout'],
      ['Market', 'Consumer e-commerce'],
    ],
  },
];
