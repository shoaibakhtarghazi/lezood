import { privacy } from '@/data/legal';
import { pageMetadata } from '@/lib/seo';
import LegalDocument from '@/components/sections/legal/LegalDocument';

export const metadata = pageMetadata({
  title: privacy.title,
  description: privacy.description,
  path: '/privacy',
});

export default function PrivacyPage() {
  return <LegalDocument doc={privacy} />;
}
