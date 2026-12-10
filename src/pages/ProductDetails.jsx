import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productsData } from '../data/products';
import { useCurrency } from '../context/CurrencyContext';
import { useCart } from '../context/CartContext';
import SizeGuide from '../components/SizeGuide';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const sizes = ['S', 'M', 'L', 'XL'];

  useEffect(() => {
    // Scroll al inicio al cargar la página
    window.scrollTo(0, 0);
    const foundProduct = productsData.find(p => p.id === parseInt(id));
    if (foundProduct) {
      setProduct(foundProduct);
    } else {
      navigate('/shop/all');
    }
  }, [id, navigate]);

  if (!product) return <div style={{ paddingTop: '100px', textAlign: 'center' }}>Cargando...</div>;

  const isProductSoldOut = product.availableSizes && product.availableSizes.length === 0;

  return (
    <div className="pdp-container">
      <div className="pdp-grid">
        {/* Columna Izquierda: Imagen Gigante con Carrusel */}
        <div className="pdp-image-col">
          <img src={product.images[currentImageIndex]} alt={product.name} className="pdp-main-image" />
          
          <div className="carousel-controls">
            <button 
              className="carousel-btn" 
              onClick={() => setCurrentImageIndex(prev => prev === 0 ? product.images.length - 1 : prev - 1)}
            >
              &#10094;
            </button>
            <button 
              className="carousel-btn" 
              onClick={() => setCurrentImageIndex(prev => prev === product.images.length - 1 ? 0 : prev + 1)}
            >
              &#10095;
            </button>
          </div>

          <div className="carousel-thumbnails">
            {product.images.map((img, index) => (
              <img 
                key={index} 
                src={img} 
                alt={`Thumbnail ${index}`} 
                className={`thumbnail ${index === currentImageIndex ? 'active' : ''}`}
                onClick={() => setCurrentImageIndex(index)}
              />
            ))}
          </div>
        </div>

        {/* Columna Derecha: Información y Compra (Sticky) */}
        <div className="pdp-info-col">
          <div className="pdp-sticky-wrapper">
            <button className="pdp-back-link" onClick={() => navigate(-1)}>
              ← VOLVER AL CATÁLOGO
            </button>
            <h1 className="pdp-title">{product.name}</h1>
            <div className="pdp-price-wrapper" style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <p className="pdp-price" style={{ marginBottom: 0 }}>{formatPrice(product.price)}</p>
              {product.originalPrice && (
                <p className="pdp-price-old" style={{ textDecoration: 'line-through', color: 'var(--text-secondary)', fontSize: '1.2rem', marginBottom: 0 }}>
                  {formatPrice(product.originalPrice)}
                </p>
              )}
            </div>

            {isProductSoldOut ? (
              <div className="pdp-stock-alert sold-out-badge">
                ❌ AGOTADO / SOLD OUT
              </div>
            ) : (
              product.stockAlert && (
                <div className="pdp-stock-alert">
                  {product.stockAlert}
                </div>
              )
            )}

            <div className="pdp-description">
              <p>PIEZA EXCLUSIVA DE <span className="notranslate" translate="no">LEC HOUSE</span>.</p>
              <ul>
                <li>100% ALGODÓN HEAVYWEIGHT (PESO PESADO)</li>
                <li>SILUETA BOXY / OVERSIZED FIT</li>
                <li>CUELLO REFORZADO</li>
                <li>RECOMENDACIONES DE CUIDADO ESPECIALES</li>
              </ul>
            </div>

            <div className="pdp-size-selector">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span className="pdp-label" style={{ marginBottom: 0 }}>SELECCIONA UNA TALLA:</span>
                <button className="size-guide-trigger" onClick={() => setIsSizeGuideOpen(true)}>GUÍA DE TALLAS</button>
              </div>
              <div className="size-options">
                {sizes.map(size => {
                  const isAvailable = !product.availableSizes || product.availableSizes.includes(size);
                  return (
                    <button 
                      key={size}
                      className={`size-btn ${selectedSize === size ? 'selected' : ''} ${!isAvailable ? 'sold-out' : ''}`}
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
              className={`pdp-add-btn ${isProductSoldOut ? 'disabled' : ''}`} 
              disabled={isProductSoldOut || !selectedSize}
              onClick={() => addToCart(product, selectedSize)}
            >
              {isProductSoldOut ? 'PRODUCTO AGOTADO' : (selectedSize ? 'AÑADIR AL CARRITO' : 'SELECCIONA UNA TALLA')}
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
          </div>
        </div>
      </div>
      <SizeGuide isOpen={isSizeGuideOpen} onClose={() => setIsSizeGuideOpen(false)} />
    </div>
  );
};

export default ProductDetails;
