import React from 'react';
import './FamiliaLecHouse.css';

const FamiliaLecHouse = ({ title }) => {
  // 28 imágenes procesadas profesionalmente y recortadas en vertical
  const images = Array.from({ length: 28 }, (_, i) => `/assets/familia/familia_${i + 1}.jpg`);

  return (
    <section className="familia-grid-section">
      {title && (
        <div className="familia-header">
          <h2 className="familia-title">{title}</h2>
        </div>
      )}
      <div className="familia-grid">
        {images.map((src, index) => (
          <div key={index} className="familia-card">
            <div className="familia-image-wrapper">
              <img src={src} alt={`Familia LEC HOUSE ${index + 1}`} className="familia-image" loading="lazy" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FamiliaLecHouse;
