import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useCurrency } from '../context/CurrencyContext';
import './ProductGrid.css';

const ProductGrid = ({ title, products = [] }) => {
  const { formatPrice } = useCurrency();
  const { t } = useTranslation();

  return (
    <section className="skeleton-grid-section">
      <div className="skeleton-header">
        <h2 className="skeleton-title">{title}</h2>
      </div>
      <div className="skeleton-grid">
        {products.map(product => {
          const isSoldOut = product.availableSizes && product.availableSizes.length === 0;
          return (
            <Link to={`/product/${product.id}`} key={product.id} style={{ textDecoration: 'none' }}>
              <div className={`skeleton-card ${isSoldOut ? 'card-sold-out' : ''}`}>
                <div className="skeleton-image-wrapper">
                  <img src={product.images[0]} alt={product.name} className="skeleton-image primary-img" />
                  <img src={product.images[1] || product.images[0]} alt={`${product.name} alternate`} className="skeleton-image secondary-img" />
                  {isSoldOut && (
                    <div className="grid-sold-out-badge">SOLD OUT</div>
                  )}
                  <div className="skeleton-overlay">
                    {isSoldOut ? (
                      <button className="skeleton-btn-add disabled-btn" disabled>AGOTADO</button>
                    ) : (
                      <button className="skeleton-btn-add">{t('nav_cart')}</button>
                    )}
                  </div>
                </div>
                <div className="skeleton-info">
                  <h3 className="skeleton-name">{product.name}</h3>
                  <div className="skeleton-price-wrapper" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.2rem' }}>
                    <p className="skeleton-price" style={{ margin: 0 }}>{formatPrice(product.price)}</p>
                    {product.originalPrice && (
                      <p className="skeleton-price-old" style={{ textDecoration: 'line-through', color: 'var(--text-secondary)', fontSize: '0.85em', margin: 0 }}>
                        {formatPrice(product.originalPrice)}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default ProductGrid;
