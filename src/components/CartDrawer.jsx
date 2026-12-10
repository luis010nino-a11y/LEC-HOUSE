import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import './CartDrawer.css';

const CartDrawer = () => {
  const { cartItems, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, getCartTotal } = useCart();
  const { formatPrice } = useCurrency();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  return (
    <>
      <div className="cart-overlay" onClick={() => setIsCartOpen(false)}></div>
      <div className="cart-drawer">
        <div className="cart-header">
          <h2>CARRITO ({cartItems.reduce((acc, item) => acc + item.quantity, 0)})</h2>
          <button className="close-cart" onClick={() => setIsCartOpen(false)}>✕</button>
        </div>

        <div className="cart-items">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <p>TU CARRITO ESTÁ VACÍO.</p>
            </div>
          ) : (
            cartItems.map((item, index) => (
              <div key={index} className="cart-item">
                <img src={item.product.images[0]} alt={item.product.name} className="cart-item-img" />
                <div className="cart-item-details">
                  <h4>{item.product.name}</h4>
                  <p className="cart-item-size">TALLA: {item.size}</p>
                  <div className="cart-item-price-wrapper" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <p className="cart-item-price" style={{ margin: 0 }}>{formatPrice(item.product.price)}</p>
                    {item.product.originalPrice && (
                      <p className="cart-item-price-old" style={{ textDecoration: 'line-through', color: 'var(--text-secondary)', fontSize: '0.85em', margin: 0 }}>
                        {formatPrice(item.product.originalPrice)}
                      </p>
                    )}
                  </div>
                  
                  <div className="cart-item-actions">
                    <div className="qty-controls">
                      <button onClick={() => updateQuantity(item.product.id, item.size, -1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.product.id, item.size, 1)}>+</button>
                    </div>
                    <button className="remove-item" onClick={() => removeFromCart(item.product.id, item.size)}>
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
            <p className="shipping-note">El envío gratis se calculará en el checkout.</p>
            <button className="checkout-btn" onClick={handleCheckout}>
              PROCEDER AL PAGO
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
