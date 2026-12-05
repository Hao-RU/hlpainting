import { MessageSquare, MapPin, FileText, ThumbsUp } from 'lucide-react';
import './Process.css';
import PaintChip from './PaintChip';
import { WALLS } from '../paintColours';
import { t } from '../lib/i18n';

const ICONS = [MessageSquare, MapPin, FileText, ThumbsUp];

export default function Process() {
  const copy = t().process;
  return (
    <section id="process" className="process" data-wall style={{ background: WALLS.process.hex }}>
      <PaintChip {...WALLS.process} />
      <div className="container">
        <div className="process__header">
          <span className="section-label">{copy.label}</span>
          <h2 className="section-title">{copy.title}</h2>
          <p className="section-subtitle">{copy.subtitle}</p>
        </div>

        <div className="process__steps">
          {copy.steps.map((step, i) => {
            const Icon = ICONS[i] ?? MessageSquare;
            const number = String(i + 1).padStart(2, '0');
            return (
              <div key={number} className="process-step">
                <div className="process-step__top">
                  <span className="process-step__number">{number}</span>
                  <div className="process-step__icon">
                    <Icon size={22} />
                  </div>
                  {i < copy.steps.length - 1 && <div className="process-step__connector" />}
                </div>
                <h3 className="process-step__title">{step.title}</h3>
                <p className="process-step__desc">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
