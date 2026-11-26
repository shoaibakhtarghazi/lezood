// Self-hosted fonts via next/font (no external requests, no layout shift).
// Each font exposes a CSS variable that src/styles/tokens.css uses (--f-sans, --f-serif, --f-mono).
import localFont from 'next/font/local';

export const instrumentSans = localFont({
  src: '../fonts/InstrumentSans-400-700.woff2',
  weight: '400 700',
  style: 'normal',
  display: 'swap',
  variable: '--font-instrument-sans',
  // the headings use font-stretch (94-96%), so the width axis must be declared
  declarations: [{ prop: 'font-stretch', value: '75% 100%' }],
});

export const instrumentSerif = localFont({
  src: '../fonts/InstrumentSerif-Italic-400.woff2',
  weight: '400',
  style: 'italic',
  display: 'swap',
  variable: '--font-instrument-serif',
});

export const jetbrainsMono = localFont({
  src: [
    { path: '../fonts/JetBrainsMono-400.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/JetBrainsMono-500.woff2', weight: '500', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-jetbrains-mono',
});

// Put this on <html> so the variables exist everywhere.
export const fontVariables = [instrumentSans, instrumentSerif, jetbrainsMono]
  .map((f) => f.variable)
  .join(' ');
