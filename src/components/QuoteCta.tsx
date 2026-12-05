import { CheckCircle, Phone, ClipboardList, ArrowRight } from 'lucide-react';
import './QuoteForm.css';
import './QuoteCta.css';
import PaintChip from './PaintChip';
import { WALLS } from '../paintColours';
import { QUOTE_PAGE } from '../lib/site';
import { href, t } from '../lib/i18n';

// The home page's "ready to start" section: two ways in, a call or the quote
// page. The form itself lives on /get-a-quote (or /zh/get-a-quote) so every
// request comes through one place, and Google Ads can count it there.
export default function QuoteCta() {
  const copy = t().quoteCta;
  return (
    <section id="quote" className="quote" data-wall style={{ background: WALLS.quote.hex }}>
      <PaintChip {...WALLS.quote} />
      <div className="container">
        <div className="quote__wrapper">
          <div className="quote__info">
            <span className="section-label">{copy.label}</span>
            <h2 className="section-title" style={{ color: 'var(--color-white)' }}>
              {copy.titleLine1}<br />{copy.titleLine2}
            </h2>
            <p className="quote__desc">{copy.desc}</p>

            <div className="quote__benefits">
              {copy.benefits.map(b => (
                <div key={b} className="quote__benefit">
                  <CheckCircle size={18} />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="qcta">
            <a href={href(QUOTE_PAGE)} className="qcta__option qcta__option--main">
              <span className="qcta__icon"><ClipboardList size={26} /></span>
              <span className="qcta__text">
                <span className="qcta__title">{copy.mainTitle}</span>
                <span className="qcta__sub">{copy.mainSub}</span>
              </span>
              <ArrowRight size={20} className="qcta__arrow" />
            </a>

            <div className="qcta__or"><span>{copy.or}</span></div>

            <a href="tel:0403764216" className="qcta__option">
              <span className="qcta__icon"><Phone size={24} /></span>
              <span className="qcta__text">
                <span className="qcta__title">{copy.callTitle}</span>
                <span className="qcta__sub">{copy.callSub}</span>
              </span>
              <ArrowRight size={20} className="qcta__arrow" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
