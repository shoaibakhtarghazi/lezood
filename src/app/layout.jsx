import '@/styles/index.css';
import { site } from '@/data/site';
import { fontVariables } from '@/lib/fonts';
import SiteBackground from '@/components/layout/SiteBackground';
import ScrollProgress from '@/components/layout/ScrollProgress';
import SmoothScroll from '@/components/layout/SmoothScroll';
import RevealOnScroll from '@/components/layout/RevealOnScroll';
import PointerEffects from '@/components/layout/PointerEffects';
import Nav from '@/components/layout/Nav';
import Footer from '@/components/layout/Footer';
import JsonLd from '@/components/seo/JsonLd';
import { OG_IMAGE, organizationSchema } from '@/lib/seo';

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — AI & Custom Software Engineering`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  // Defaults for the social preview (the home page uses these; other pages set their own with
  // pageMetadata() in src/lib/seo.js).
  openGraph: {
    title: `${site.name} — AI & Custom Software Engineering`,
    description: site.description,
    url: '/',
    siteName: site.name,
    type: 'website',
    locale: 'en_US',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} — AI & Custom Software Engineering`,
    description: site.description,
    images: [OG_IMAGE.url],
  },
};

export const viewport = { themeColor: '#0a0b0d' };

// Runs before the first paint. It switches on the CSS that hides [data-reveal] elements
// (never when the visitor prefers reduced motion). If the page scripts never start, the
// timer switches it off again so nothing stays invisible.
const motionScript = `
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('js-motion');
  setTimeout(function () {
    if (!document.documentElement.dataset.revealReady) {
      document.documentElement.classList.remove('js-motion');
    }
  }, 5000);
}`;

export default function RootLayout({ children }) {
  return (
    // suppressHydrationWarning: the inline script adds a class to <html> before React starts.
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body>
        <JsonLd data={organizationSchema()} />
        <SiteBackground />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <ScrollProgress />
        <SmoothScroll />
        <RevealOnScroll />
        <PointerEffects />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}