import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_LOGO, BRAND_NAME, NAV_LINKS } from '../data/navigation.js';
import './Header.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  // Close the drawer if the viewport grows to desktop width or Escape is pressed
  useEffect(() => {
    if (!menuOpen) return undefined;
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onChange = (e) => e.matches && setMenuOpen(false);
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    desktop.addEventListener('change', onChange);
    document.addEventListener('keydown', onKey);
    return () => {
      desktop.removeEventListener('change', onChange);
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const MenuIcon = menuOpen ? X : Menu;

  return (
    <header className="site-header fade-down">
      <div className="site-header__inner">
        <a href="#top" className="site-header__brand" aria-label={`${BRAND_NAME} — back to top`}>
          <img
            src={BRAND_LOGO.src}
            width={BRAND_LOGO.width}
            height={BRAND_LOGO.height}
            alt={BRAND_NAME}
            className="site-header__logo"
            fetchPriority="high"
          />
        </a>

        <nav aria-label="Primary Navigation" className="site-header__nav">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="site-header__link link-underline">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <a href="#estimator" className="btn btn--dark btn--sm site-header__cta">
            Book Consultation
          </a>

          <button
            type="button"
            className="site-header__toggle"
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu-drawer"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <MenuIcon key={menuOpen ? 'x' : 'menu'} size={20} className="icon-swap" aria-hidden="true" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-menu-drawer" className="site-header__drawer fade-down anim-fast">
          <div className="site-header__drawer-inner">
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className={`site-header__drawer-link fade-up anim-fast stagger-item${
                  i === NAV_LINKS.length - 1 ? ' site-header__drawer-link--last' : ''
                }`}
                style={{ '--stagger-index': i, '--stagger-step': '45ms' }}
              >
                {link.label}
              </a>
            ))}
            <a href="#estimator" onClick={closeMenu} className="btn btn--dark site-header__drawer-cta">
              Book Consultation
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
