import { useMemo } from 'react';
import {
  ALL_FILTER_SIZES,
  JEAN_SIZES,
  SHIRT_SIZES,
  countProductsBySize,
  filterProductsBySize
} from '../utils/sizeFilter';
import './SizeFilterBar.css';

const SizeFilterBar = ({ products = [], selectedSize = null, onSelectSize }) => {
  const hasShirts = useMemo(() => products.some((p) => p.type === 'tshirt'), [products]);
  const hasJeans = useMemo(() => products.some((p) => p.type === 'jeans'), [products]);
  const sizeCounts = useMemo(
    () => countProductsBySize(products, ALL_FILTER_SIZES),
    [products]
  );

  const activeCount = useMemo(
    () => (selectedSize ? filterProductsBySize(products, selectedSize).length : products.length),
    [products, selectedSize]
  );

  if (!hasShirts && !hasJeans) return null;

  const handleToggle = (size) => {
    if (!onSelectSize) return;
    if (size === null || size === selectedSize) {
      onSelectSize(null);
      return;
    }
    onSelectSize(size);
  };

  const matchLabel = `${activeCount} ${activeCount === 1 ? 'PRENDA' : 'PRENDAS'}`;

  return (
    <section className="size-filter-wrapper" aria-label="Buscar por talla">
      <div className="size-filter-bar">
        <div className="size-filter-top">
          <div className="size-filter-heading">
            <svg
              className="size-filter-icon"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="square"
              aria-hidden="true"
            >
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="7" y1="12" x2="17" y2="12" />
              <line x1="10" y1="18" x2="14" y2="18" />
            </svg>
            <span className="size-filter-title">BUSCAR POR TALLA</span>
          </div>

          {selectedSize && (
            <div className="size-filter-status">
              <span className="size-filter-match-count">
                {matchLabel} EN TALLA {selectedSize}
              </span>
              <button
                type="button"
                className="size-filter-clear"
                onClick={() => handleToggle(null)}
              >
                LIMPIAR ✕
              </button>
            </div>
          )}
        </div>

        <div className="size-filter-controls">
          <button
            type="button"
            className={`size-filter-btn size-filter-all ${!selectedSize ? 'active' : ''}`}
            aria-pressed={!selectedSize}
            onClick={() => handleToggle(null)}
          >
            <span>TODAS</span>
          </button>

          {hasShirts && (
            <div className="size-filter-group" role="group" aria-label="Tallas de camisetas">
              <span className="size-filter-group-label">CAMISETAS</span>
              <div className="size-filter-options">
                {SHIRT_SIZES.map((size) => {
                  const count = sizeCounts[size] || 0;
                  const isActive = selectedSize === size;
                  const isEmpty = count === 0;
                  return (
                    <button
                      key={size}
                      type="button"
                      className={`size-filter-btn ${isActive ? 'active' : ''} ${isEmpty ? 'empty' : ''}`}
                      aria-pressed={isActive}
                      aria-label={`Talla ${size}, ${count} ${count === 1 ? 'prenda' : 'prendas'}`}
                      disabled={isEmpty}
                      onClick={() => handleToggle(size)}
                    >
                      <span className="size-filter-label">{size}</span>
                      <span className="size-filter-badge">{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {hasJeans && (
            <div className="size-filter-group" role="group" aria-label="Tallas de jeans">
              <span className="size-filter-group-label">JEANS</span>
              <div className="size-filter-options">
                {JEAN_SIZES.map((size) => {
                  const count = sizeCounts[size] || 0;
                  const isActive = selectedSize === size;
                  const isEmpty = count === 0;
                  return (
                    <button
                      key={size}
                      type="button"
                      className={`size-filter-btn ${isActive ? 'active' : ''} ${isEmpty ? 'empty' : ''}`}
                      aria-pressed={isActive}
                      aria-label={`Talla ${size}, ${count} ${count === 1 ? 'prenda' : 'prendas'}`}
                      disabled={isEmpty}
                      onClick={() => handleToggle(size)}
                    >
                      <span className="size-filter-label">{size}</span>
                      <span className="size-filter-badge">{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default SizeFilterBar;
