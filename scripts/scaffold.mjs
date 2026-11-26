// One-time helper.  Usage:  node scripts/scaffold.mjs
// Creates the professional folder skeleton and a placeholder page for every route of lezood.com.
// Safe to re-run: it never overwrites a page you have edited. Only untouched placeholders
// (files that still contain the word "Placeholder") are refreshed. Delete this script afterwards if you like.
import fs from 'node:fs';
import path from 'node:path';

const dirs = [
  'public/images',
  'src/components/layout',
  'src/components/ui',
  'src/components/sections/home',
  'src/components/sections/services',
  'src/components/sections/portfolio',
  'src/components/sections/about',
  'src/components/sections/contact',
  'src/components/sections/partners',
  'src/components/mocks',
  'src/components/forms',
  'src/hooks',
  'src/lib',
  'src/three',
  'src/styles',
  'src/assets/projects',
  'src/app/api',
  'docs',
];
for (const d of dirs) {
  fs.mkdirSync(d, { recursive: true });
  const keep = path.join(d, '.gitkeep');
  if (!fs.readdirSync(d).length) fs.writeFileSync(keep, '');
}

// [route folder, page title]  (same URLs as the live site)
const routes = [
  ['services', 'Services'],
  ['portfolio', 'Portfolio'],
  ['about', 'About'],
  ['contact', 'Contact'],
  ['partners/apply', 'Become a Partner'],
  ['partner/login', 'Partner Login'],
  ['privacy', 'Privacy Policy'],
  ['terms', 'Terms of Service'],
  ['security', 'Security'],
];
const page = (title) => `export const metadata = { title: '${title}' };

export default function ${title.replace(/[^A-Za-z]/g, '')}Page() {
  return (
    <section className="wrap" style={{ paddingBlock: '140px 80px' }}>
      <p className="eyebrow mono">Placeholder</p>
      <h1 className="h1">${title}</h1>
    </section>
  );
}
`;
const isPlaceholder = (p) => fs.readFileSync(p, 'utf8').includes('>Placeholder<');
const write = (p, content) => {
  const exists = fs.existsSync(p);
  if (exists && !isPlaceholder(p)) return console.log(`skip   ${p} (edited)`);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content);
  console.log(`${exists ? 'update' : 'create'} ${p}`);
};
for (const [dir, title] of routes) write(`src/app/${dir}/page.jsx`, page(title));

write(
  'src/app/not-found.jsx',
  `import Link from 'next/link';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="wrap" style={{ paddingBlock: '140px 80px' }}>
      <p className="eyebrow mono">404</p>
      <h1 className="h1">Page not found</h1>
      <p className="lede">
        <Link href="/" className="link">Back to home</Link>
      </p>
    </section>
  );
}
`
);
console.log('\nSkeleton ready.');
