import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import './FAQ.css';
import PaintChip from './PaintChip';
import { WALLS } from '../paintColours';
import { t } from '../lib/i18n';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const copy = t().faq;

  const toggle = (i: number) => {
    setOpenIndex(prev => (prev === i ? null : i));
  };

  return (
    <section id="faq" className="faq" data-wall style={{ background: WALLS.faq.hex }}>
      <PaintChip {...WALLS.faq} />
      <div className="container">
        <div className="faq__layout">
          <div className="faq__header">
            <span className="section-label">{copy.label}</span>
            <h2 className="section-title">{copy.title}</h2>
            <p className="section-subtitle">{copy.subtitle}</p>
            <a href="#quote" className="btn btn-primary faq__cta" onClick={(e) => { e.preventDefault(); document.querySelector('#quote')?.scrollIntoView({ behavior: 'smooth' }); }}>
              {copy.cta}
            </a>
          </div>

          <div className="faq__list">
            {copy.items.map((faq, i) => (
              <div
                key={faq.q}
                className={`faq__item ${openIndex === i ? 'faq__item--open' : ''}`}
              >
                <button className="faq__question" onClick={() => toggle(i)} aria-expanded={openIndex === i}>
                  <span>{faq.q}</span>
                  <ChevronDown size={20} className="faq__chevron" />
                </button>
                <div className="faq__answer-wrapper">
                  <div className="faq__answer">
                    <p>{faq.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
