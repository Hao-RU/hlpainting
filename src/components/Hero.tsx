import { ArrowRight, Star, Shield, Clock, Award, UserRound } from 'lucide-react';
import './Hero.css';
import heroImg from '../assets/Frontpage.png';
import PaintChip from './PaintChip';
import { WALLS } from '../paintColours';
import { QUOTE_PAGE } from '../lib/site';
import { href, t } from '../lib/i18n';

const TRUST_ICONS = [Award, Clock, UserRound];

export default function Hero() {
  const copy = t().hero;
  return (
    <section className="hero" id="intro" data-wall style={{ background: WALLS.intro.hex }}>
      <PaintChip {...WALLS.intro} />
      <div className="hero__bg">
        <div className="hero__gradient" />
      </div>

      <div className="hero__content container">
        <div className="hero__text">
          <div className="hero__badge">
            <Star size={14} fill="currentColor" />
            <span>{copy.badge}</span>
          </div>

          <h1 className="hero__title">
            {copy.titleLead}
            <span className="hero__title-accent">{copy.titleAccent}</span>
          </h1>

          <p className="hero__subtitle">{copy.subtitle}</p>

          <div className="hero__actions">
            <a href={href(QUOTE_PAGE)} className="btn btn-primary btn--lg">
              {copy.ctaPrimary}
              <ArrowRight size={18} />
            </a>
            <a href="#services" className="btn btn-outline btn--lg" onClick={(e) => { e.preventDefault(); document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' }); }}>
              {copy.ctaSecondary}
            </a>
          </div>

          <div className="hero__trust">
            {copy.trust.map((label, i) => {
              const Icon = TRUST_ICONS[i];
              return (
                <div key={label} className="hero__trust-item">
                  <Icon size={18} />
                  <span>{label}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__card hero__card--main">
            <img src={heroImg} alt={copy.imageAlt} className="hero__card-img" width={1200} height={800} loading="eager" />
          </div>
          <div className="hero__floating-card">
            <div className="hero__floating-icon">
              <Shield size={20} />
            </div>
            <div>
              <span className="hero__floating-title">{copy.warrantyTitle}</span>
              <span className="hero__floating-sub">{copy.warrantySub}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
