import { Star, Quote, ExternalLink } from 'lucide-react';
import './Testimonials.css';
import PaintChip from './PaintChip';
import { WALLS } from '../paintColours';
import { currentLang, t } from '../lib/i18n';
import { REVIEWS, REVIEW_COUNT, REVIEW_PROFILE_URL, REVIEW_RATING, relativeTime } from '../lib/reviews';

// The reviews themselves live in content/reviews.json and are refreshed from
// the Google Business Profile at build time — see lib/reviews.ts. Nothing
// about a review is written here, so there is no way for the words on the
// page to drift from what the customer actually left on Google.
export default function Testimonials() {
  const copy = t().testimonials;
  const lang = currentLang();

  if (REVIEWS.length === 0) return null;

  return (
    <section id="testimonials" className="testimonials" data-wall style={{ background: WALLS.testimonials.hex }}>
      <PaintChip {...WALLS.testimonials} />
      <div className="container">
        <div className="testimonials__header">
          <div>
            <span className="section-label">{copy.label}</span>
            <h2 className="section-title">{copy.title}</h2>
            <p className="section-subtitle">{copy.subtitle}</p>
            {REVIEW_RATING !== null && REVIEW_COUNT !== null && (
              <p className="testimonials__rating">{copy.ratingSummary(REVIEW_RATING, REVIEW_COUNT)}</p>
            )}
            {copy.translatedNote && <p className="testimonials__note">{copy.translatedNote}</p>}
          </div>
        </div>

        <div className="testimonials__scroll">
          {REVIEWS.map((r) => {
            const when = relativeTime(r.publishedAt, lang);
            const stars = Math.round(r.rating);
            return (
              <div key={`${r.author}-${r.publishedAt ?? ''}`} className="testimonial-card">
                <div className="testimonial-card__inner">
                  <Quote className="testimonial-card__quote-icon" size={32} />
                  <div className="testimonial-card__stars" aria-label={copy.starsLabel(r.rating)}>
                    {Array.from({ length: stars }).map((_, j) => (
                      <Star key={j} size={14} fill="currentColor" />
                    ))}
                  </div>
                  {/* lang= marks the language the customer wrote in, so a
                      screen reader and Google both read it correctly even on
                      the other version of the site. */}
                  <p className="testimonial-card__text" lang={r.languageCode ?? undefined}>
                    {r.text}
                  </p>
                  <div className="testimonial-card__author">
                    {r.photoUrl ? (
                      <img
                        className="testimonial-card__avatar testimonial-card__avatar--photo"
                        src={r.photoUrl}
                        alt=""
                        width={44}
                        height={44}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="testimonial-card__avatar">{r.author.charAt(0)}</div>
                    )}
                    <div>
                      <span className="testimonial-card__name">{r.author}</span>
                      {when && <span className="testimonial-card__location">{when}</span>}
                    </div>
                  </div>
                  <span className="testimonial-card__service">{copy.source}</span>
                </div>
              </div>
            );
          })}
        </div>

        {REVIEW_PROFILE_URL && (
          <p className="testimonials__all">
            <a href={REVIEW_PROFILE_URL} target="_blank" rel="noopener noreferrer">
              {copy.viewOnGoogle} <ExternalLink size={14} />
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
