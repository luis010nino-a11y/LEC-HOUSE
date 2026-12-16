import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/cartHelpers';
import { useCurrency } from '../context/currencyHelpers';
import { SITE_CONFIG } from '../config/siteConfig';
import './CartDrawer.css';

const CartDrawer = () => {
  const { cartItems, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, getCartTotal } = useCart();
  const { formatPrice } = useCurrency();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isCartOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsCartOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCartOpen, setIsCartOpen]);

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  return (
    <>
      <div className="cart-overlay" onClick={() => setIsCartOpen(false)}></div>
      <div className="cart-drawer" role="dialog" aria-modal="true" aria-label="Carrito de compras">
        <div className="cart-header">
          <h2>CARRITO ({cartItems.reduce((acc, item) => acc + item.quantity, 0)})</h2>
          <button type="button" className="close-cart" aria-label="Cerrar carrito" onClick={() => setIsCartOpen(false)}>✕</button>
        </div>

        <div className="cart-items">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <p>TU CARRITO ESTÁ VACÍO.</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={`${item.product.id}-${item.size}-${item.qualityId || 'default'}`} className="cart-item">
                {item.product.images?.[0] && (
                  <img src={item.product.images[0]} alt={item.product.name} width={80} height={100} className="cart-item-img" />
                )}
                <div className="cart-item-details">
                  <h4>{item.product.name}</h4>
                  <p className="cart-item-size">
                    TALLA: {item.size}{item.quality ? ` • ${item.quality}` : ''}
                  </p>
                  <div className="cart-item-price-wrapper" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <p className="cart-item-price" style={{ margin: 0 }}>
                      {formatPrice(item.product.price * item.quantity)}
                    </p>
                    {item.product.originalPrice && (
                      <p className="cart-item-price-old" style={{ margin: 0 }}>
                        {formatPrice(item.product.originalPrice * item.quantity)}
                      </p>
                    )}
                  </div>

                  <div className="cart-item-actions">
                    <div className="qty-controls">
                      <button
                        type="button"
                        aria-label="Disminuir cantidad"
                        disabled={item.quantity <= 1}
                        style={{ opacity: item.quantity <= 1 ? 0.35 : 1, cursor: item.quantity <= 1 ? 'not-allowed' : 'pointer' }}
                        onClick={() => updateQuantity(item.product.id, item.size, -1, item.qualityId)}
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        aria-label="Aumentar cantidad"
                        disabled={item.quantity >= SITE_CONFIG.maxCartQuantity}
                        style={{ opacity: item.quantity >= SITE_CONFIG.maxCartQuantity ? 0.35 : 1, cursor: item.quantity >= SITE_CONFIG.maxCartQuantity ? 'not-allowed' : 'pointer' }}
                        onClick={() => updateQuantity(item.product.id, item.size, 1, item.qualityId)}
                      >
                        +
                      </button>
                    </div>
                    <button type="button" className="remove-item" onClick={() => removeFromCart(item.product.id, item.size, item.qualityId)}>
                      REMOVER
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>SUBTOTAL</span>
              <span>{formatPrice(getCartTotal())}</span>
            </div>
            <p className="shipping-note">Envío gratis incluido a toda Colombia.</p>
            <button type="button" className="checkout-btn" onClick={handleCheckout}>
              PROCEDER AL PAGO
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
