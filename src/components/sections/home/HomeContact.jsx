import '@/styles/sections/forms-extra.css';
import '@/styles/sections/home-contact.css';
import { site } from '@/data/site';
import { homeContact, contactSide } from '@/data/contact';
import SpotlightCard from '@/components/ui/SpotlightCard';
import ServiceIcon from '@/components/sections/services/ServiceIcon';
import CopyEmail from '@/components/forms/CopyEmail';
import HomeInquiryForm from '@/components/forms/HomeInquiryForm';

// Home: "Start a Project": the pitch, WhatsApp and email on one side, a short form on the other.
// (The full form is on /contact.) Text is in src/data/contact.js.
export default function HomeContact() {
  const whatsapp = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(contactSide.whatsapp.message)}`;

  return (
    <section className="sec sec--contact" id="start" aria-labelledby="start-title">
      <div className="wrap">
        <SpotlightCard as="div" className="contact">
          <div className="contact__intro">
            <p className="eyebrow mono">{homeContact.eyebrow}</p>
            <h2 id="start-title" className="h2">
              Ready to build your next <em>breakthrough</em>?
            </h2>
            <p className="sec__sub">{homeContact.lede}</p>
            <ul className="assure">
              {homeContact.assurances.map(({ icon, label }) => (
                <li key={label}>
                  <ServiceIcon name={icon} />
                  {label}
                </li>
              ))}
            </ul>
            <a className="btn btn--ghost hc-wa" href={whatsapp} target="_blank" rel="noopener noreferrer">
              <span>
                {homeContact.whatsapp.label} <em className="mono">({homeContact.whatsapp.note})</em>
              </span>
              <span className="sr"> (opens in new tab)</span>
            </a>
            <CopyEmail email={site.email} />
          </div>
          <HomeInquiryForm />
        </SpotlightCard>
      </div>
    </section>
  );
}
