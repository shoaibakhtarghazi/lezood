import Link from 'next/link';
import { site } from '@/data/site';
import { footerExplore, legalNav } from '@/data/navigation';
import Logo from '@/components/ui/Logo';

const socialLabels = {
  x: 'X / Twitter',
  linkedin: 'LinkedIn',
  instagram: 'Instagram',
  facebook: 'Facebook',
  tiktok: 'TikTok',
};

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot__top">
          <div>
            <Link href="/" className="logo" aria-label="Lezood home">
              <Logo />
            </Link>
            <p className="foot__tag">{site.tagline}</p>
          </div>

          <nav aria-label="Footer" className="foot__cols">
            <div>
              <p className="mono foot__h">Explore</p>
              <ul>
                {footerExplore.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mono foot__h">Follow</p>
              <ul>
                {Object.entries(site.social).map(([key, url]) => (
                  <li key={key}>
                    <a href={url} target="_blank" rel="noopener noreferrer">
                      {socialLabels[key]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mono foot__h">Contact</p>
              <ul>
                <li>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
                <li>
                  <a
                    href={`https://wa.me/${site.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                </li>
                <li className="foot__plain">{site.location}</li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="foot__base mono">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <span className="foot__legal">
            {legalNav.map(({ href, label }) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
