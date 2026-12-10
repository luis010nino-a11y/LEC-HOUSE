import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import './Checkout.css';

const Checkout = () => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const { formatPrice, currency } = useCurrency();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    cedula: '',
    email: '',
    phone: '',
    address: '',
    city: ''
  });
  
  const [errorMsg, setErrorMsg] = useState('');

  if (cartItems.length === 0) {
    return (
      <div className="checkout-empty">
        <h2>TU CARRITO ESTÁ VACÍO</h2>
        <button onClick={() => navigate('/shop/all')} className="btn-primary">VOLVER A LA TIENDA</button>
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorMsg(''); // Limpiar error al escribir
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validación estricta de Correo Electrónico
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(formData.email)) {
      setErrorMsg('Por favor ingresa un correo electrónico real (ej: tu.nombre@gmail.com).');
      return;
    }

    // Validación estricta de Nombres (solo letras y espacios)
    const nameRegex = /^[A-Za-zÁ-ÿ\s]+$/;
    if (!nameRegex.test(formData.name)) {
      setErrorMsg('El nombre solo debe contener letras. Por favor corrige la información.');
      return;
    }

    // Validación estricta de Cédula (solo números)
    const cedulaRegex = /^[0-9]+$/;
    if (!cedulaRegex.test(formData.cedula)) {
      setErrorMsg('La cédula solo debe contener números. Sin puntos ni guiones.');
      return;
    }

    // Validación estricta de Teléfono (solo números, mínimo 7 dígitos)
    const phoneRegex = /^[0-9]{7,15}$/;
    if (!phoneRegex.test(formData.phone)) {
      setErrorMsg('El número de celular solo debe contener números (sin + ni espacios).');
      return;
    }
    
    // Construir mensaje de WhatsApp
    let message = `*NUEVO PEDIDO - LEC HOUSE*%0A%0A`;
    message += `*DATOS DEL CLIENTE:*%0A`;
    message += `- Nombre: ${formData.name}%0A`;
    message += `- CC: ${formData.cedula}%0A`;
    message += `- Teléfono: ${formData.phone}%0A`;
    message += `- Correo: ${formData.email}%0A`;
    message += `- Dirección: ${formData.address}, ${formData.city}%0A%0A`;
    
    message += `*RESUMEN DE COMPRA:*%0A`;
    cartItems.forEach(item => {
      const imagePath = item.product.images && item.product.images[0];
      const imageUrl = imagePath
        ? (imagePath.startsWith('http') ? imagePath : `${window.location.origin}${imagePath.startsWith('/') ? '' : '/'}${imagePath}`)
        : '';
      message += `- ${item.quantity}x ${item.product.name} (Talla: ${item.size}) - ${formatPrice(item.product.price * item.quantity)}`;
      if (imageUrl) {
        message += `%0A  Ver prenda: ${imageUrl}`;
      }
      message += `%0A`;
    });
    
    message += `%0A*TOTAL A PAGAR: ${formatPrice(getCartTotal())} ${currency}*%0A%0A`;
    message += `Hola, acabo de realizar este pedido en la página. ¿Me podrían indicar los datos de Bancolombia o Nequi para realizar el pago?`;

    // Número proporcionado por el usuario
    const whatsappNumber = "573045753513";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

    // Limpiar carrito y redirigir
    clearCart();
    window.open(whatsappUrl, '_blank');
    navigate('/');
  };

  return (
    <div className="checkout-container">
      <div className="checkout-grid">
        
        {/* Formulario */}
        <div className="checkout-form-section">
          <h2>DATOS DE ENVÍO</h2>
          <form onSubmit={handleSubmit} className="checkout-form">
            <div className="form-row">
              <input type="text" name="name" placeholder="Nombre Completo" required onChange={handleChange} />
              <input type="text" name="cedula" placeholder="Cédula de Ciudadanía" required onChange={handleChange} />
            </div>
            <div className="form-row">
              <input type="email" name="email" placeholder="Correo Electrónico" required onChange={handleChange} />
              <input type="tel" name="phone" placeholder="Celular / WhatsApp" required onChange={handleChange} />
            </div>
            <input type="text" name="address" placeholder="Dirección de Envío Completa" required onChange={handleChange} />
            <input type="text" name="city" placeholder="Ciudad / Municipio" required onChange={handleChange} />
            
            {errorMsg && <div className="checkout-error" style={{ color: '#ff3333', fontSize: '0.9rem', marginTop: '0.5rem' }}>{errorMsg}</div>}
            
            <button type="submit" className="checkout-submit-btn">
              CONFIRMAR PEDIDO (VÍA WHATSAPP)
            </button>
            <p className="checkout-disclaimer">Al confirmar, serás redirigido a WhatsApp para finalizar tu pago por Nequi o Bancolombia.</p>
          </form>
        </div>

        {/* Resumen */}
        <div className="checkout-summary-section">
          <h2>RESUMEN</h2>
          <div className="summary-items">
            {cartItems.map((item, idx) => (
              <div key={idx} className="summary-item">
                <div className="summary-item-info">
                  <span className="qty">{item.quantity}x</span>
                  <span className="name">{item.product.name} ({item.size})</span>
                </div>
                <div className="summary-item-price-wrapper" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  {item.product.originalPrice && (
                    <span className="price-old" style={{ textDecoration: 'line-through', color: 'var(--text-secondary)', fontSize: '0.85em' }}>
                      {formatPrice(item.product.originalPrice * item.quantity)}
                    </span>
                  )}
                  <span className="price">{formatPrice(item.product.price * item.quantity)}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="summary-total">
            <span>TOTAL</span>
            <span>{formatPrice(getCartTotal())}</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Checkout;
