import { site } from '@/data/site';

// Served at /robots.txt
export default function robots() {
  const base = site.url.replace(/\/$/, '');
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/partner/login', '/styleguide'] }],
    sitemap: `${base}/sitemap.xml`,
  };
}
