// One-time helper.  Usage:  node scripts/split-css.mjs
// Splits src/styles/_original.css into small modules (tokens, base, components, sections) and
// writes src/styles/index.css that imports them in the ORIGINAL order, so nothing changes visually.
// It also points the font variables at next/font (see src/lib/fonts.js).
// Afterwards you can delete _original.css and this script.
import fs from 'node:fs';
import path from 'node:path';

const SRC = 'src/styles/_original.css';
if (!fs.existsSync(SRC)) {
  console.error(`${SRC} not found. Run "npm run extract" first.`);
  process.exit(1);
}
const css = fs.readFileSync(SRC, 'utf8');

// Where each module starts (in file order). The first module starts at character 0.
const cuts = [
  { file: 'tokens.css', at: null },
  { file: 'base.css', at: /^\*, \*::before, \*::after/m },
  { file: 'typography.css', at: /^\/\* ───────── Type ─/m },
  { file: 'components/progress.css', at: /^\/\* ───────── Progress ─/m },
  { file: 'components/logo.css', at: /^\/\* ───────── Logo/m },
  { file: 'components/buttons.css', at: /^\/\* ───────── Buttons & links ─/m },
  { file: 'components/nav.css', at: /^\/\* ───────── Nav ─/m },
  { file: 'sections/hero.css', at: /^\/\* ───────── Hero ─/m },
  { file: 'sections/section.css', at: /^\/\* ───────── Sections ─/m },
  { file: 'components/cards.css', at: /^\/\* ───────── Cards \(shared\) ─/m },
  { file: 'sections/bento.css', at: /^\/\* ───────── Bento ─/m },
  { file: 'components/mocks.css', at: /^\/\* chat \*\//m },
  { file: 'sections/work.css', at: /^\/\* ───────── Work:/m },
  { file: 'sections/process.css', at: /^\/\* ───────── Process:/m },
  { file: 'components/process-demos.css', at: /^\/\* call \*\//m },
  { file: 'sections/why.css', at: /^\/\* ───────── Compare \+ stats ─/m },
  { file: 'sections/voices.css', at: /^\/\* ───────── Voices ─/m },
  { file: 'sections/faq.css', at: /^\/\* ───────── FAQ ─/m },
  { file: 'sections/contact.css', at: /^\/\* ───────── Contact ─/m },
  { file: 'sections/partner-footer.css', at: /^\/\* ───────── Partner \+ footer ─/m },
  { file: 'responsive.css', at: /^\/\* ───────── Responsive ─/m },
];

// 1) find the start of every module
let last = -1;
const starts = cuts.map((c) => {
  const i = c.at ? css.search(c.at) : 0;
  if (i < 0) throw new Error(`Marker for ${c.file} not found. Was _original.css edited?`);
  if (i <= last) throw new Error(`Marker for ${c.file} is out of order.`);
  last = i;
  return i;
});

// 2) cut
const parts = cuts.map((c, k) => ({
  file: c.file,
  text: css.slice(starts[k], k + 1 < cuts.length ? starts[k + 1] : css.length).trim() + '\n',
}));

// 3) safety check: the pieces joined back together must equal the original (ignoring whitespace)
const squash = (s) => s.replace(/\s+/g, '');
if (squash(parts.map((p) => p.text).join('')) !== squash(css)) {
  throw new Error('Split check failed: pieces do not add up to the original CSS.');
}

// 4) fonts now come from next/font (CSS variables set on <html>)
const tokens = parts[0];
const before = tokens.text;
tokens.text = tokens.text
  .replace(/--f-sans:\s*"Instrument Sans",/, '--f-sans: var(--font-instrument-sans),')
  .replace(/--f-serif:\s*"Instrument Serif",/, '--f-serif: var(--font-instrument-serif),')
  .replace(/--f-mono:\s*"JetBrains Mono",/, '--f-mono: var(--font-jetbrains-mono),');
if (tokens.text === before)
  throw new Error('Could not find the --f-sans/--f-serif/--f-mono lines.');

// 5) write files + index.css
for (const p of parts) {
  const out = path.join('src/styles', p.file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, p.text);
}
fs.writeFileSync(
  'src/styles/index.css',
  '/* Import order matters: it is the original cascade order. */\n' +
    parts.map((p) => `@import './${p.file}';`).join('\n') +
    '\n'
);

console.log(`Split ${(css.length / 1024).toFixed(0)} KB into ${parts.length} files. Check passed.`);
for (const p of parts) console.log(`  ${p.file.padEnd(32)} ${p.text.split('\n').length - 1} lines`);
console.log(
  '\nNext: update src/app/layout.jsx to import "@/styles/index.css", then delete _original.css.'
);
