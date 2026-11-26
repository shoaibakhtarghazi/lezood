// Single source of truth for site-wide facts. Edit here, not inside components.

export const site = {
  name: 'Lezood',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.lezood.com',
  tagline: 'AI and custom software, engineered for real operations.',
  description:
    'Lezood designs and builds AI agents, workflow automation, internal tools and SaaS products. Senior engineers only, fixed-price sprints, proposal in 48 hours.',
  email: 'hello@lezood.com',
  // Decided: +92 311 4910259 everywhere (the old footer used a different number).
  whatsapp: '923114910259',
  location: 'Islamabad, Pakistan',
  social: {
    x: 'https://x.com/lezoodofficial',
    linkedin: 'https://www.linkedin.com/company/lezood/home/',
    instagram: 'https://www.instagram.com/lezood.official/',
    facebook: 'https://www.facebook.com/profile.php?id=61594230462080',
    tiktok: 'https://www.tiktok.com/@lezood.official',
  },
};

// // Same routes as lezood.com
// export const nav = [
//   { href: '/', label: 'Home' },
//   { href: '/services', label: 'Services' },
//   { href: '/portfolio', label: 'Portfolio' },
//   { href: '/about', label: 'About' },
//   { href: '/contact', label: 'Contact' },
// ];
