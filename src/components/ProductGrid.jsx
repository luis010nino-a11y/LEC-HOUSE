import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCurrency } from '../context/currencyHelpers';
import './ProductGrid.css';

const supportsHover = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(hover: hover)').matches;

const ProductCard = ({ product, formatPrice, canHover }) => {
  const [hasHovered, setHasHovered] = useState(false);

  const hasQualities = Array.isArray(product.qualities) && product.qualities.length > 1;
  const availableQualities = hasQualities
    ? product.qualities.filter(q => !Array.isArray(q.availableSizes) || q.availableSizes.length > 0)
    : [];
  const isSoldOut = hasQualities
    ? availableQualities.length === 0
    : Array.isArray(product.availableSizes) && product.availableSizes.length === 0;

  let qualityBadge = null;
  if (!isSoldOut && hasQualities) {
    if (availableQualities.length > 1) {
      qualityBadge = '2 CALIDADES';
    } else if (availableQualities[0]?.id === 'calidad_2') {
      qualityBadge = 'SOLO CALIDAD 2';
    }
  }

  const displayPrice = (() => {
    if (hasQualities && availableQualities.length > 1) {
      const minPrice = Math.min(...availableQualities.map(q => q.price));
      return `Desde ${formatPrice(minPrice)}`;
    }
    if (hasQualities && availableQualities.length === 1) {
      return formatPrice(availableQualities[0].price);
    }
    return formatPrice(product.price);
  })();

  const secondarySrc = product.images[1] || product.images[0];

  return (
    <Link
      to={`/product/${product.id}`}
      style={{ textDecoration: 'none' }}
      onMouseEnter={canHover && !hasHovered ? () => setHasHovered(true) : undefined}
    >
      <div className={`skeleton-card ${isSoldOut ? 'card-sold-out' : ''}`}>
        <div className="skeleton-image-wrapper">
          <img
            src={product.images[0]}
            alt={product.name}
            width={600}
            height={800}
            className="skeleton-image primary-img"
            loading="lazy"
            decoding="async"
          />
          {canHover && hasHovered && (
            <img
              src={secondarySrc}
              alt={`${product.name} vista alternativa`}
              width={600}
              height={800}
              className="skeleton-image secondary-img"
              loading="lazy"
              decoding="async"
            />
          )}
          {qualityBadge && (
            <div className="grid-quality-badge">{qualityBadge}</div>
          )}
          {isSoldOut && (
            <div className="grid-sold-out-badge">SOLD OUT</div>
          )}
          <div className="skeleton-overlay">
            {isSoldOut ? (
              <span className="skeleton-btn-add disabled-btn" style={{ display: 'block', textAlign: 'center' }}>
                AGOTADO
              </span>
            ) : (
              <span className="skeleton-btn-add" style={{ display: 'block', textAlign: 'center' }}>
                VER PRENDA
              </span>
            )}
          </div>
        </div>
        <div className="skeleton-info">
          <h3 className="skeleton-name">{product.name}</h3>
          <div className="skeleton-price-wrapper">
            <p className="skeleton-price">{displayPrice}</p>
          </div>
        </div>
      </div>
    </Link>
  );
};

const ProductGrid = ({ title, eyebrow, products = [] }) => {
  const { formatPrice } = useCurrency();
  const canHover = supportsHover();
  const countLabel = `${String(products.length).padStart(2, '0')} ${products.length === 1 ? 'PIEZA' : 'PIEZAS'}`;

  return (
    <section className="skeleton-grid-section">
      <div className="skeleton-header">
        <div>
          {eyebrow && <p className="skeleton-eyebrow">{eyebrow}</p>}
          <h2 className="skeleton-title">{title}</h2>
        </div>
        <span className="skeleton-count">{countLabel}</span>
      </div>
      <div className="skeleton-grid">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            formatPrice={formatPrice}
            canHover={canHover}
          />
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;
