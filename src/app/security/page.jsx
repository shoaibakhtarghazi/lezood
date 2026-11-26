import { security } from '@/data/legal';
import { pageMetadata } from '@/lib/seo';
import LegalDocument from '@/components/sections/legal/LegalDocument';

export const metadata = pageMetadata({
  title: security.title,
  description: security.description,
  path: '/security',
});

export default function SecurityPage() {
  return <LegalDocument doc={security} />;
}
