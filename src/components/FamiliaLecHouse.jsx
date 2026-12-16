import { useState } from 'react';
import './FamiliaLecHouse.css';

const TOTAL_FAMILIA_PHOTOS = 28;
const INITIAL_VISIBLE = 12;

const FamiliaLecHouse = ({ title, showAll = false }) => {
  const [expanded, setExpanded] = useState(showAll);
  const allImages = Array.from({ length: TOTAL_FAMILIA_PHOTOS }, (_, i) => `/assets/familia/familia_${i + 1}.jpg`);
  const visibleImages = expanded ? allImages : allImages.slice(0, INITIAL_VISIBLE);

  return (
    <section className="familia-grid-section">
      {title && (
        <div className="familia-header">
          <h2 className="familia-title">{title}</h2>
        </div>
      )}
      <div className="familia-grid">
        {visibleImages.map((src, index) => (
          <div key={src} className="familia-card">
            <div className="familia-image-wrapper">
              <img
                src={src}
                alt={`Familia LEC HOUSE ${index + 1}`}
                width={600}
                height={750}
                className="familia-image"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        ))}
      </div>
      {!expanded && (
        <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <button
            type="button"
            className="btn-outline"
            onClick={() => setExpanded(true)}
          >
            VER MÁS FOTOS ({TOTAL_FAMILIA_PHOTOS - INITIAL_VISIBLE}+)
          </button>
        </div>
      )}
    </section>
  );
};

export default FamiliaLecHouse;
