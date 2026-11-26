// One-time helper.  Usage:  node scripts/extract.mjs Lezood-Website-Redesign.html
//
// The original design is a single HTML file with its CSS, fonts and screenshots embedded as
// base64. This pulls them out into real files:
//   CSS         -> src/styles/_original.css   (reference copy; split into modules in Part 1/Step 2)
//   Fonts       -> src/fonts/*.woff2 + src/fonts/fonts.json (descriptors for next/font)
//   Screenshots -> src/assets/projects/*.jpg
import fs from 'node:fs';

const file = process.argv[2];
if (!file) {
  console.error('Usage: node scripts/extract.mjs <path-to-Lezood-Website-Redesign.html>');
  process.exit(1);
}
if (!fs.existsSync(file)) {
  console.error(`File not found: ${file}`);
  process.exit(1);
}
const html = fs.readFileSync(file, 'utf8');
const styleMatch = html.match(/<style>([\s\S]*?)<\/style>/);
if (!styleMatch) {
  console.error('No <style> block found. Is this the right file?');
  process.exit(1);
}

const out = (p, data) => {
  fs.mkdirSync(p.slice(0, p.lastIndexOf('/')), { recursive: true });
  fs.writeFileSync(p, data);
};
const pick = (block, prop) => (block.match(new RegExp(`${prop}:\\s*([^;]+);`)) || [])[1]?.trim();

// 1) Fonts: write each woff2 and remember its descriptors. @font-face is removed from the CSS
//    because Next.js loads fonts itself (next/font/local).
const fonts = [];
let css = styleMatch[1].replace(/@font-face\s*\{[\s\S]*?\}/g, (block) => {
  const family = pick(block, 'font-family').replace(/['"]/g, '');
  const style = pick(block, 'font-style') || 'normal';
  const weight = pick(block, 'font-weight') || '400';
  const b64 = block.match(/base64,([A-Za-z0-9+/=]+)\)/)?.[1];
  if (!b64) return '';
  const name = `${family.replace(/\s+/g, '')}${style === 'italic' ? '-Italic' : ''}-${weight.replace(/\s+/g, '-')}.woff2`;
  out(`src/fonts/${name}`, Buffer.from(b64, 'base64'));
  fonts.push({
    family,
    file: name,
    style,
    weight,
    stretch: pick(block, 'font-stretch') || null,
    display: pick(block, 'font-display') || 'swap',
    unicodeRange: pick(block, 'unicode-range') || null,
  });
  return '';
});
out('src/fonts/fonts.json', JSON.stringify(fonts, null, 2) + '\n');

// 2) CSS
css = css.replace(/\n{3,}/g, '\n\n').trim() + '\n';
out('src/styles/_original.css', css);

// 3) Project screenshots (in the order they appear in the design)
const names = ['governata', 'akru', 'hugabu'];
const imgs = [...html.matchAll(/<img src="data:image\/jpeg;base64,([A-Za-z0-9+/=]+)"/g)];
imgs.forEach((m, i) =>
  out(`src/assets/projects/${names[i] || `work-${i + 1}`}.jpg`, Buffer.from(m[1], 'base64'))
);

console.log(`CSS ${(css.length / 1024).toFixed(0)} KB -> src/styles/_original.css`);
console.log(`${fonts.length} fonts -> src/fonts (${fonts.map((f) => f.file).join(', ')})`);
console.log(`${imgs.length} screenshots -> src/assets/projects`);
