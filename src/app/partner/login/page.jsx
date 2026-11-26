import '@/styles/sections/forms-extra.css';
import '@/styles/sections/partner-pages.css';
import Link from 'next/link';
import { partnerLogin } from '@/data/partner';
import SpotlightCard from '@/components/ui/SpotlightCard';
import LogoMark from '@/components/ui/LogoMark';
import PartnerLoginForm from '@/components/forms/PartnerLoginForm';

export const metadata = {
  title: 'Partner Login',
  robots: { index: false, follow: false }, // a sign-in page does not belong in search results
};

export default function PartnerLoginPage() {
  return (
    <section className="pt-login" aria-labelledby="login-title">
      <div className="wrap">
        <SpotlightCard as="div" className="pt-card pt-card--login" data-reveal="">
          <span className="pt-login__logo" aria-hidden="true">
            <LogoMark />
          </span>
          <h1 id="login-title" className="pt-login__title">
            {partnerLogin.title}
          </h1>
          <p className="pt-login__sub">{partnerLogin.sub}</p>
          <p className="eyebrow mono pt-login__tag">{partnerLogin.tagline}</p>
          <PartnerLoginForm />
          <p className="pt-switch">
            Not a partner yet?{' '}
            <Link className="link" href="/partners/apply">
              Apply here
            </Link>
          </p>
        </SpotlightCard>
      </div>
    </section>
  );
}
