// Metadata helpers. Every page calls pageMetadata() so each gets its own title, description,
// canonical URL and social preview (Next replaces nested fields instead of merging them, so the
// full openGraph/twitter objects are built here once).
import { site } from '@/data/site';
import { logo } from '@/data/brand';

export const OG_IMAGE = {
  url: '/og.jpg', // public/og.jpg, 1200x630 (made absolute through metadataBase in the root layout)
  width: 1200,
  height: 630,
  alt: `${site.name}: ${site.tagline}`,
};

export function pageMetadata({ title, description, path }) {
  const full = `${title} — ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: full,
      description,
      url: path,
      siteName: site.name,
      type: 'website',
      locale: 'en_US',
      images: [OG_IMAGE],
    },
    twitter: { card: 'summary_large_image', title: full, description, images: [OG_IMAGE.url] },
  };
}

// Structured data: tells search engines who Lezood is.
export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: site.name,
    url: site.url,
    email: site.email,
    description: site.description,
    image: `${site.url}${OG_IMAGE.url}`,
    ...(logo.src ? { logo: `${site.url}${logo.src}` } : {}),
    address: { '@type': 'PostalAddress', addressLocality: 'Islamabad', addressCountry: 'PK' },
    areaServed: 'Worldwide',
    sameAs: Object.values(site.social),
  };
}
