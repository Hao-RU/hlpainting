import { useState, useEffect } from 'react';
import { Phone, Menu, X, Languages } from 'lucide-react';
import './Navbar.css';
import logo from '../assets/polaris-google-profile-logo.jpg';
import { QUOTE_PAGE, goToSection, isHomePage } from '../lib/site';
import { HREFLANG, LANG_LABEL, LANG_NAME, currentPath, href, localise, otherLang, t } from '../lib/i18n';

/**
 * The language switch. A plain link to the same page in the other language,
 * not a button that swaps text in place: Google follows links, so this is what
 * lets the Chinese pages be discovered and indexed at all.
 */
function LangToggle({ className = '' }: { className?: string }) {
  const other = otherLang();
  const copy = t().nav;
  return (
    <a
      className={`navbar__lang ${className}`}
      href={localise(currentPath(), other)}
      hrefLang={HREFLANG[other]}
      lang={HREFLANG[other]}
      title={LANG_NAME[other]}
      aria-label={copy.switchLanguage}
    >
      <Languages size={15} aria-hidden="true" />
      <span>{LANG_LABEL[other]}</span>
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const copy = t();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const links = [
    { label: copy.nav.services, href: '#services' },
    { label: copy.nav.process, href: '#process' },
    { label: copy.nav.gallery, href: '#gallery' },
    { label: copy.nav.testimonials, href: '#testimonials' },
    { label: copy.nav.faq, href: '#faq' },
  ];

  const handleNav = (hash: string) => {
    setMobileOpen(false);
    goToSection(hash);
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : 'navbar--top'} ${mobileOpen ? 'navbar--open' : ''}`}>
      <div className="navbar__inner container">
        <a href={href('/')} className="navbar__logo" onClick={(e) => { if (isHomePage()) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); } }}>
          <img src={logo} alt="Polaris Painting &amp; Decorating" className="navbar__logo-img" />
          <div className="navbar__logo-text">
            <span className="navbar__logo-name">Polaris Painting &amp; Decorating</span>
            <span className="navbar__logo-sub">{copy.footer.tagline}</span>
          </div>
        </a>

        <ul className="navbar__links">
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href} onClick={(e) => { e.preventDefault(); handleNav(l.href); }}>{l.label}</a>
            </li>
          ))}
        </ul>

        <div className="navbar__actions">
          <LangToggle />
          <a href="tel:0403764216" className="navbar__phone">
            <Phone size={16} />
            <span>0403 764 216</span>
          </a>
          <a href={href(QUOTE_PAGE)} className="btn btn-primary navbar__cta">
            {copy.nav.quoteCta}
          </a>
        </div>

        <div className="navbar__compact">
          <LangToggle className="navbar__lang--compact" />
          <button
            className="navbar__toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={copy.nav.toggleMenu}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <div className={`navbar__mobile ${mobileOpen ? 'navbar__mobile--open' : ''}`}>
        <ul>
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href} onClick={(e) => { e.preventDefault(); handleNav(l.href); }}>{l.label}</a>
            </li>
          ))}
        </ul>
        <div className="navbar__mobile-actions">
          <a href="tel:0403764216" className="navbar__phone">
            <Phone size={18} />
            <span>0403 764 216</span>
          </a>
          <a href={href(QUOTE_PAGE)} className="btn btn-primary" style={{ width: '100%' }}>
            {copy.nav.quoteCta}
          </a>
        </div>
      </div>
    </nav>
  );
}
