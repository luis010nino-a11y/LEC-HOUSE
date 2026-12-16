import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { productsData } from '../data/products';
import { useCurrency } from '../context/currencyHelpers';
import { useCart } from '../context/cartHelpers';
import { useSale } from '../context/saleHelpers';
import { getEffectiveUnitPricing } from '../utils/salePricing';
import { usePageTitle } from '../hooks/usePageTitle';
import SizeGuide from '../components/SizeGuide';
import './ProductDetails.css';

const ProductDetailsContent = ({ product }) => {
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();
  const { addToCart, isCartOpen } = useCart();
  const { isSaleActive } = useSale();

  usePageTitle(product.name, {
    description: `${product.name} — Pieza exclusiva LEC HOUSE. Envío gratis a toda Colombia.`
  });

  const [selectedSize, setSelectedSize] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const touchStartX = useRef(null);
  const didSwipeRef = useRef(false);

  const hasQualities = Array.isArray(product.qualities) && product.qualities.length > 1;
  const defaultQuality = hasQualities
    ? product.qualities.find(q => !q.availableSizes || q.availableSizes.length > 0) || product.qualities[0]
    : null;
  const [selectedQualityId, setSelectedQualityId] = useState(defaultQuality ? defaultQuality.id : null);

  const activeQuality = hasQualities
    ? product.qualities.find(q => q.id === selectedQualityId) || product.qualities[0]
    : null;

  const sizes = product.sizes || ['S', 'M', 'L', 'XL'];
  const images = product.images && product.images.length > 0 ? product.images : [];
  const currentImage = images[currentImageIndex] || images[0];
  const hasMultipleImages = images.length > 1;

  const activePricing = getEffectiveUnitPricing(product, activeQuality?.id || null, isSaleActive);
  const activeAvailableSizes = activeQuality ? activeQuality.availableSizes : product.availableSizes;
  const isSoldOut = activeAvailableSizes && activeAvailableSizes.length === 0;
  const isJeans = product.type === 'jeans';

  const handleSelectQuality = (quality) => {
    setSelectedQualityId(quality.id);
    if (selectedSize && quality.availableSizes && !quality.availableSizes.includes(selectedSize)) {
      setSelectedSize(null);
    }
  };

  const backRoute = product.collection === 'almighty' ? '/shop/collection/almighty' : '/shop/category/new_drop';
  const sectionLabel = product.collection === 'almighty' ? 'ALTERNATIVAS' : (isJeans ? 'JEANS' : 'BOXY FIT');

  const { prevProduct, nextProduct } = useMemo(() => {
    const group = productsData.filter(p => p.collection === product.collection && p.type === product.type);
    const index = group.findIndex(p => p.id === product.id);
    return {
      prevProduct: index > 0 ? group[index - 1] : null,
      nextProduct: index >= 0 && index < group.length - 1 ? group[index + 1] : null
    };
  }, [product.collection, product.type, product.id]);

  const handleCloseToCatalog = useCallback(() => {
    navigate(backRoute);
  }, [navigate, backRoute]);

  const handleBack = useCallback(() => {
    if (window.history.state && window.history.state.idx > 0) {
      navigate(-1);
    } else {
      navigate(backRoute);
    }
  }, [navigate, backRoute]);

  const handlePrevImage = useCallback(() => {
    if (hasMultipleImages) {
      setCurrentImageIndex(prev => (prev === 0 ? images.length - 1 : prev - 1));
    }
  }, [hasMultipleImages, images.length]);

  const handleNextImage = useCallback(() => {
    if (hasMultipleImages) {
      setCurrentImageIndex(prev => (prev === images.length - 1 ? 0 : prev + 1));
    }
  }, [hasMultipleImages, images.length]);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isLightboxOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'Escape') {
        if (isLightboxOpen) {
          setIsLightboxOpen(false);
          return;
        }
        // No expulsar al usuario si hay cualquier otro modal/dialog abierto (Newsletter, ChatBot, Carrito, Guía)
        if (isSizeGuideOpen || isCartOpen || document.querySelector('[role="dialog"]')) {
          return;
        }
        handleCloseToCatalog();
        return;
      }

      if (hasMultipleImages && !isSizeGuideOpen && !isCartOpen) {
        if (e.key === 'ArrowLeft') handlePrevImage();
        else if (e.key === 'ArrowRight') handleNextImage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasMultipleImages, isLightboxOpen, isSizeGuideOpen, isCartOpen, handleCloseToCatalog, handlePrevImage, handleNextImage]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    didSwipeRef.current = false;
  };

  const handleTouchEnd = (e) => {
    if (!hasMultipleImages || touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX;
    if (typeof endX !== 'number') return;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 40) {
      didSwipeRef.current = true;
      if (delta > 0) handlePrevImage();
      else handleNextImage();
    }
  };

  const imageCounter = `${String(currentImageIndex + 1).padStart(2, '0')} / ${String(images.length).padStart(2, '0')}`;

  return (
    <div className="pdp-container">
      <button
        type="button"
        className="pdp-close-btn"
        aria-label="Cerrar prenda y volver al catálogo"
        title="Volver al catálogo (Esc)"
        onClick={handleCloseToCatalog}
      >
        ✕
      </button>

      <div className="pdp-grid">
        <div className="pdp-image-col" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
          {currentImage && (
            <button
              type="button"
              aria-label={`Ampliar imagen de ${product.name}`}
              onClick={() => setIsLightboxOpen(true)}
              style={{ width: '100%', height: '100%', padding: 0, display: 'block', background: 'none', border: 'none' }}
            >
              <img
                src={currentImage}
                alt={product.name}
                width={900}
                height={1200}
                className="pdp-main-image"
                title="Clic para ampliar"
              />
            </button>
          )}

          {images.length > 0 && (
            <div className="pdp-image-counter">{imageCounter}</div>
          )}

          {hasMultipleImages && (
            <>
              <div className="carousel-controls">
                <button type="button" className="carousel-btn" aria-label="Imagen anterior" onClick={handlePrevImage}>
                  &#10094;
                </button>
                <button type="button" className="carousel-btn" aria-label="Siguiente imagen" onClick={handleNextImage}>
                  &#10095;
                </button>
              </div>

              <div className="carousel-thumbnails">
                {images.map((img, index) => (
                  <button
                    key={img}
                    type="button"
                    aria-label={`Ver vista ${index + 1} de ${product.name}`}
                    onClick={() => setCurrentImageIndex(index)}
                    style={{ padding: 0, background: 'none', border: 'none', display: 'flex' }}
                  >
                    <img
                      src={img}
                      alt={`${product.name} vista ${index + 1}`}
                      width={42}
                      height={52}
                      className={`thumbnail ${index === currentImageIndex ? 'active' : ''}`}
                    />
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="pdp-info-col">
          <div className="pdp-sticky-wrapper">
            <div className="pdp-top-nav">
              <button type="button" className="pdp-back-link" onClick={handleBack}>
                ← VOLVER
              </button>
              <nav className="pdp-breadcrumb" aria-label="Ruta de navegación">
                <Link to="/">INICIO</Link>
                <span>/</span>
                <Link to={backRoute}>{sectionLabel}</Link>
                <span>/</span>
                <span className="pdp-breadcrumb-current">{product.name}</span>
              </nav>
            </div>

            <h1 className="pdp-title">{product.name}</h1>

            <div className="pdp-price-wrapper">
              <p className="pdp-price">{formatPrice(activePricing.price)}</p>
              {activePricing.originalPrice && (
                <p className="pdp-price-old">{formatPrice(activePricing.originalPrice)}</p>
              )}
              {!isSoldOut && activePricing.discountPercent > 0 && (
                <span className="pdp-discount-pill">-{activePricing.discountPercent}% OFF</span>
              )}
            </div>

            {isSoldOut && (
              <div className="pdp-stock-alert sold-out-badge">
                ❌ AGOTADO / SOLD OUT
              </div>
            )}

            <div className="pdp-description">
              <p>PIEZA EXCLUSIVA DE <span className="notranslate" translate="no">LEC HOUSE</span>.</p>
              {isJeans ? (
                <ul>
                  <li>100% DENIM HEAVYWEIGHT (ALTO GRAMAJE)</li>
                  <li>CORTE BAGGY / WIDE-LEG FIT</li>
                  <li>DETALLES GRÁFICOS EXCLUSIVOS</li>
                  <li>RECOMENDACIONES DE CUIDADO ESPECIALES</li>
                </ul>
              ) : (
                <ul>
                  <li>{activeQuality?.id === 'calidad_2' ? 'TELA ALTERNATIVA (CALIDAD 2)' : '100% ALGODÓN HEAVYWEIGHT (PESO PESADO)'}</li>
                  <li>SILUETA BOXY / OVERSIZED FIT</li>
                  <li>CUELLO REFORZADO</li>
                  <li>RECOMENDACIONES DE CUIDADO ESPECIALES</li>
                </ul>
              )}
            </div>

            {hasQualities && (
              <div className="pdp-quality-selector">
                <span className="pdp-label">CALIDAD DE TELA:</span>
                <div className="quality-options">
                  {product.qualities.map(q => {
                    const qSoldOut = Array.isArray(q.availableSizes) && q.availableSizes.length === 0;
                    const qPricing = getEffectiveUnitPricing(product, q.id, isSaleActive);
                    return (
                      <button
                        type="button"
                        key={q.id}
                        className={`quality-btn ${activeQuality?.id === q.id ? 'selected' : ''} ${qSoldOut ? 'sold-out' : ''}`}
                        disabled={qSoldOut}
                        onClick={() => handleSelectQuality(q)}
                      >
                        <span className="quality-btn-label">{q.label}</span>
                        <span className="quality-btn-price">
                          {qSoldOut ? 'AGOTADO' : formatPrice(qPricing.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="pdp-size-selector">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span className="pdp-label" style={{ marginBottom: 0 }}>SELECCIONA UNA TALLA:</span>
                <button type="button" className="size-guide-trigger" onClick={() => setIsSizeGuideOpen(true)}>
                  GUÍA DE TALLAS
                </button>
              </div>
              <div className="size-options">
                {sizes.map(size => {
                  const isAvailable = !activeAvailableSizes || activeAvailableSizes.includes(size);
                  return (
                    <button
                      type="button"
                      key={size}
                      className={`size-btn ${selectedSize === size ? 'selected' : ''} ${isAvailable ? '' : 'sold-out'}`}
                      disabled={!isAvailable}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              className={`pdp-add-btn ${isSoldOut ? 'disabled' : ''}`}
              disabled={isSoldOut || !selectedSize}
              onClick={() => addToCart(product, selectedSize, activeQuality)}
            >
              {isSoldOut ? 'PRODUCTO AGOTADO' : (selectedSize ? 'AÑADIR AL CARRITO' : 'SELECCIONA UNA TALLA')}
            </button>

            <div className="pdp-accordion">
              <details>
                <summary>RECOMENDACIONES DE CUIDADO Y LAVADO</summary>
                <div className="care-instructions" style={{ lineHeight: '1.6', fontSize: '0.9rem', color: 'var(--text-secondary)', padding: '1rem 0' }}>
                  <p style={{ fontWeight: 'bold', color: 'var(--text-primary)', marginTop: '0.5rem', marginBottom: '0.2rem' }}>🧺 LAVADO</p>
                  <ul style={{ paddingLeft: '1.2rem', margin: '0 0 1rem 0', listStyleType: 'disc' }}>
                    <li><strong>Del revés:</strong> Voltea siempre la prenda para proteger el tejido externo y los detalles gráficos de la fricción.</li>
                    <li><strong>Agua fría y ciclo suave:</strong> El agua caliente puede encoger el algodón y dañar la estructura de la tela burda. Usa un detergente suave.</li>
                    <li><strong>Sin suavizantes:</strong> El exceso de suavizante se acumula en las fibras de algodón y, a la larga, endurece la tela y afecta su caída.</li>
                    <li><strong>No retorcer:</strong> Al sacar la prenda de la lavadora, presiónala suavemente para quitar el exceso de agua, pero nunca la retuerzas.</li>
                  </ul>

                  <p style={{ fontWeight: 'bold', color: 'var(--text-primary)', marginTop: '1.5rem', marginBottom: '0.2rem' }}>☀️ SECADO Y ALMACENAMIENTO</p>
                  <ul style={{ paddingLeft: '1.2rem', margin: '0 0 1rem 0', listStyleType: 'disc' }}>
                    <li><strong>Evita la secadora:</strong> El calor directo de la máquina debilita las fibras, encoge el algodón y puede cuartear las estampas.</li>
                    <li><strong>Secado a la sombra:</strong> Tiende la prenda al aire libre, preferiblemente en un lugar ventilado y alejada del sol directo, lo que evitará que los colores se decoloren.</li>
                    <li><strong>Evita las pinzas:</strong> Cuelga tus prendas de modo que no queden marcadas por las pinzas de ropa.</li>
                    <li><strong>No las cuelgues por largos periodos (Buzos pesados):</strong> Al ser telas de alto gramaje (como las de 400g), el peso del buzo hará que se estire y se deforme en los hombros. Dóblalos y guárdalos en un cajón.</li>
                  </ul>

                  <p style={{ fontWeight: 'bold', color: 'var(--text-primary)', marginTop: '1.5rem', marginBottom: '0.2rem' }}>👕 PLANCHADO</p>
                  <ul style={{ paddingLeft: '1.2rem', margin: '0 0 0.5rem 0', listStyleType: 'disc' }}>
                    <li><strong>Del revés:</strong> Nunca pases la plancha caliente de forma directa sobre estampados, bordados o apliques.</li>
                    <li><strong>Temperatura media:</strong> Si es necesario desarrugar la prenda, plánchala a temperatura baja o media, siempre con la prenda dada vuelta o utilizando un paño fino de algodón como barrera.</li>
                  </ul>
                </div>
              </details>
              <details>
                <summary>INFORMACIÓN DE ENVÍO</summary>
                <p>Envíos gratuitos a nivel nacional (Colombia). Entregas de 3 a 5 días hábiles después del despacho.</p>
              </details>
              <details>
                <summary>POLÍTICA DE DEVOLUCIÓN</summary>
                <p>Todas las ventas son finales debido a la exclusividad de nuestros drops. Solo cambios por defectos de fábrica en un plazo de 7 días.</p>
              </details>
            </div>

            {(prevProduct || nextProduct) && (
              <div className="pdp-adjacent-nav">
                {prevProduct ? (
                  <Link to={`/product/${prevProduct.id}`} replace className="pdp-adj-link">
                    ← {prevProduct.name}
                  </Link>
                ) : (
                  <span></span>
                )}
                {nextProduct && (
                  <Link to={`/product/${nextProduct.id}`} replace className="pdp-adj-link pdp-adj-next">
                    {nextProduct.name} →
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {isLightboxOpen && currentImage && (
        <div
          className="pdp-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Vista ampliada de ${product.name}`}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onClick={(e) => {
            if (didSwipeRef.current) {
              didSwipeRef.current = false;
              return;
            }
            if (e.target === e.currentTarget) setIsLightboxOpen(false);
          }}
        >
          <button
            type="button"
            className="pdp-lightbox-close"
            aria-label="Cerrar zoom"
            onClick={() => setIsLightboxOpen(false)}
          >
            ✕
          </button>
          {hasMultipleImages && (
            <button type="button" className="pdp-lightbox-arrow left" aria-label="Imagen anterior" onClick={handlePrevImage}>
              &#10094;
            </button>
          )}
          <img
            src={currentImage}
            alt={`${product.name} ampliada`}
            className="pdp-lightbox-img"
            onClick={() => {
              if (!didSwipeRef.current) setIsLightboxOpen(false);
            }}
          />
          {hasMultipleImages && (
            <button type="button" className="pdp-lightbox-arrow right" aria-label="Siguiente imagen" onClick={handleNextImage}>
              &#10095;
            </button>
          )}
          <div className="pdp-lightbox-counter">{imageCounter}</div>
        </div>
      )}

      <SizeGuide isOpen={isSizeGuideOpen} onClose={() => setIsSizeGuideOpen(false)} productType={product.type} />
    </div>
  );
};

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = useMemo(() => productsData.find(p => p.id === Number(id)), [id]);

  useEffect(() => {
    if (!product) {
      navigate('/shop/all', { replace: true });
    }
  }, [product, navigate]);

  if (!product) {
    return <div style={{ paddingTop: '100px', textAlign: 'center' }}>Cargando...</div>;
  }

  return <ProductDetailsContent key={product.id} product={product} />;
};

export default ProductDetails;
