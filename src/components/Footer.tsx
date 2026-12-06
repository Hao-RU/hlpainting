import { Phone, Mail, Clock, MapPin } from 'lucide-react';
import './Footer.css';
import WeChat from './WeChat';
import { QUOTE_PAGE, goToSection } from '../lib/site';
import { AREAS_PAGE, suburbBySlug, suburbIn, suburbPath } from '../lib/suburbs';
import { currentLang, href, t } from '../lib/i18n';
import logo from '../assets/polaris-google-profile-logo.jpg';

export default function Footer() {
  const year = new Date().getFullYear();
  const copy = t();
  const lang = currentLang();

  // The real services only — the last card is the "not sure what you need"
  // prompt, which does not belong in a list of services.
  const serviceLinks = copy.services.items.slice(0, -1).map((s) => s.title);

  const areaLinks = [
    'macquarie-park', 'north-ryde', 'chatswood', 'lane-cove', 'hunters-hill', 'epping',
    'lindfield', 'killara', 'pymble', 'st-ives', 'wahroonga',
  ]
    .map(suburbBySlug)
    .filter((s) => s !== undefined)
    .map((s) => ({ path: suburbPath(s), ...suburbIn(s, lang) }));

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <div className="footer__logo">
              <img src={logo} alt="Polaris Painting &amp; Decorating" className="footer__logo-img" />
              <div>
                <span className="footer__logo-name">Polaris Painting &amp; Decorating</span>
                <span className="footer__logo-sub">{copy.footer.tagline}</span>
              </div>
            </div>
            <p className="footer__desc">{copy.footer.description}</p>
            <div className="footer__contact-list">
              <a href="tel:0403764216" className="footer__contact-item">
                <Phone size={16} />
                <span>0403 764 216</span>
              </a>
              <a href="mailto:hao@polarispainting.com.au" className="footer__contact-item">
                <Mail size={16} />
                <span>hao@polarispainting.com.au</span>
              </a>
              <div className="footer__contact-item">
                <Clock size={16} />
                <span>{copy.footer.hours}</span>
              </div>
              <div className="footer__contact-item">
                <MapPin size={16} />
                <span>{copy.footer.location}</span>
              </div>
            </div>
            {/* Renders only on the Chinese pages. */}
            <WeChat compact />
          </div>

          <div className="footer__links-col">
            <h4>{copy.footer.servicesHeading}</h4>
            <ul>
              {serviceLinks.map(s => (
                <li key={s}>
                  <a href="#services" onClick={(e) => { e.preventDefault(); goToSection('#services'); }}>{s}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__links-col">
            <h4>{copy.footer.areasHeading}</h4>
            <ul>
              {areaLinks.map(a => (
                <li key={a.slug}><a href={href(a.path)}>{copy.area.placeLabel(a.name, a.englishName, a.alias)}</a></li>
              ))}
              <li><a href={href(AREAS_PAGE)}>{copy.footer.allAreas}</a></li>
            </ul>
          </div>

          <div className="footer__links-col">
            <h4>{copy.footer.quickLinksHeading}</h4>
            <ul>
              {[
                { label: copy.footer.quickLinks.services, href: '#services' },
                { label: copy.footer.quickLinks.process, href: '#process' },
                { label: copy.footer.quickLinks.gallery, href: '#gallery' },
                { label: copy.footer.quickLinks.testimonials, href: '#testimonials' },
                { label: copy.footer.quickLinks.faq, href: '#faq' },
                { label: copy.footer.quickLinks.quote, href: href(QUOTE_PAGE) },
              ].map(l => (
                <li key={l.label}>
                  <a href={l.href} onClick={(e) => { if (l.href.startsWith('#')) { e.preventDefault(); goToSection(l.href); } }}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {year} Polaris Painting &amp; Decorating. {copy.footer.rights}</p>
          <p className="footer__since">{copy.footer.abn}</p>
        </div>
      </div>
    </footer>
  );
}
