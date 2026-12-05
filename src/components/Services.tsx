import { PaintRoller, Home, Building2, Layers, MessageCircleQuestionMark, ArrowUpRight } from 'lucide-react';
import './Services.css';
import PaintChip from './PaintChip';
import { WALLS } from '../paintColours';
import { QUOTE_PAGE } from '../lib/site';
import { href, t } from '../lib/i18n';

// The order matches content/en.ts and content/zh.ts:
// interior, exterior, commercial, strata, not sure.
const ICONS = [PaintRoller, Home, Building2, Layers, MessageCircleQuestionMark];

export default function Services() {
  const copy = t().services;
  return (
    <section id="services" className="services" data-wall style={{ background: WALLS.services.hex }}>
      <PaintChip {...WALLS.services} />
      <div className="container">
        <div className="services__header">
          <span className="section-label">{copy.label}</span>
          <h2 className="section-title">{copy.titleLine1}<br />{copy.titleLine2}</h2>
          <p className="section-subtitle">{copy.subtitle}</p>
        </div>

        <div className="services__grid">
          {copy.items.map((service, i) => {
            const Icon = ICONS[i] ?? PaintRoller;
            return (
              <div key={service.title} className="service-card">
                <div className="service-card__icon">
                  <Icon size={24} />
                </div>
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__desc">{service.description}</p>
                <ul className="service-card__features">
                  {service.features.map(f => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <a href={href(QUOTE_PAGE)} className="service-card__link">
                  {copy.quoteLink} <ArrowUpRight size={16} />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
