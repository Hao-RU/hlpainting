import './Gallery.css';
import exteriorImg from '../assets/exteriorpainting1.JPEG';
import interiorImg from '../assets/interiorpainting1.png';
import commercialExtImg from '../assets/Commercialexterior1.JPEG';
import commercialIntImg from '../assets/Commercialinterior1.JPEG';
import roofImg from '../assets/roofpainting.png';
import PaintChip from './PaintChip';
import { WALLS } from '../paintColours';
import { t } from '../lib/i18n';

// Same order as the labels in content/en.ts and content/zh.ts.
const IMAGES = [exteriorImg, interiorImg, commercialExtImg, commercialIntImg, roofImg];

export default function Gallery() {
  const copy = t().gallery;
  return (
    <section id="gallery" className="gallery" data-wall style={{ background: WALLS.gallery.hex }}>
      <PaintChip {...WALLS.gallery} />
      <div className="container">
        <div className="gallery__header">
          <div>
            <span className="section-label">{copy.label}</span>
            <h2 className="section-title">{copy.title}</h2>
            <p className="section-subtitle">{copy.subtitle}</p>
          </div>
        </div>

        <div className="gallery__grid">
          {copy.projects.map((label, i) => (
            <div
              key={label}
              className={`gallery__item ${i === 0 ? 'gallery__item--large' : ''}`}
            >
              <div
                className="gallery__img"
                role="img"
                aria-label={label}
                style={{
                  backgroundImage: `url(${IMAGES[i]})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />
              <div className="gallery__overlay">
                <span className="gallery__label">{label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
