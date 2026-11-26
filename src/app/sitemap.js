import { site } from '@/data/site';

// Public pages only (not the partner login, the API or the 404). Served at /sitemap.xml.
const pages = [
  { path: '', priority: 1 },
  { path: '/services', priority: 0.9 },
  { path: '/portfolio', priority: 0.9 },
  { path: '/about', priority: 0.7 },
  { path: '/contact', priority: 0.8 },
  { path: '/partners/apply', priority: 0.5 },
  { path: '/privacy', priority: 0.2 },
  { path: '/terms', priority: 0.2 },
  { path: '/security', priority: 0.2 },
];

export default function sitemap() {
  const base = site.url.replace(/\/$/, '');
  return pages.map(({ path, priority }) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority,
  }));
}
