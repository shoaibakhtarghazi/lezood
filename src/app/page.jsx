import Hero from '@/components/sections/home/Hero';
import Services from '@/components/sections/home/Services';
import Work from '@/components/sections/home/Work';
import Process from '@/components/sections/home/Process';
import Why from '@/components/sections/home/Why';
import Voices from '@/components/sections/home/Voices';
import Faq from '@/components/sections/home/Faq';
import HomeContact from '@/components/sections/home/HomeContact';
import PartnerStrip from '@/components/sections/home/PartnerStrip';
import JsonLd from '@/components/seo/JsonLd';
import { faq } from '@/data/why';

export const metadata = { alternates: { canonical: '/' } };

// The FAQ is visible on the page, so it can be described to search engines too.
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.items.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};

// The home page: Hero, Services, Work, Process, Why, Clients, FAQ, contact, partner strip.
export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <Hero />
      <Services />
      <Work />
      <Process />
      <Why />
      <Voices />
      <Faq />
      <HomeContact />
      <PartnerStrip />
    </>
  );
}
