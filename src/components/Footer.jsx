import Reveal from './common/Reveal.jsx';
import { BRAND_LOGO_LIGHT, BRAND_NAME, NAV_LINKS } from '../data/navigation.js';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <Reveal variant="fade" className="site-footer__inner">
        <div>
          <a href="#top" className="site-footer__brand" aria-label={`${BRAND_NAME} — back to top`}>
            <img
              src={BRAND_LOGO_LIGHT.src}
              width={BRAND_LOGO_LIGHT.width}
              height={BRAND_LOGO_LIGHT.height}
              alt={BRAND_NAME}
              className="site-footer__logo"
              loading="lazy"
            />
          </a>
          <p className="site-footer__tagline">Residential, Modular Kitchen &amp; Turnkey Interior Studio</p>
        </div>

        <nav aria-label="Footer Navigation" className="site-footer__links">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="site-footer__link link-underline">
              {link.label}
            </a>
          ))}
        </nav>

        <p className="site-footer__copy">© {year} Shitansh Interiors. All rights reserved.</p>
      </Reveal>
    </footer>
  );
}
