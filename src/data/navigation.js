// Navigation lists (same routes as lezood.com). Components read these, they never hard-code links.

export const mainNav = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/partners/apply', label: 'Earn with us', highlight: true }, // gets the green $ style
];

export const footerExplore = [
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/partners/apply', label: 'Partner program' },
  { href: '/partner/login', label: 'Partner login' },
];

export const legalNav = [
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
  { href: '/security', label: 'Security' },
];
