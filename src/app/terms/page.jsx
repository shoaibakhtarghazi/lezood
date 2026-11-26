import { terms } from '@/data/legal';
import { pageMetadata } from '@/lib/seo';
import LegalDocument from '@/components/sections/legal/LegalDocument';

export const metadata = pageMetadata({
  title: terms.title,
  description: terms.description,
  path: '/terms',
});

export default function TermsPage() {
  return <LegalDocument doc={terms} />;
}
