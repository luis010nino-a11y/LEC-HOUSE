import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/cartHelpers';
import { useCurrency } from '../context/currencyHelpers';
import { buildWhatsAppUrl, formatCOP, sanitizeWhatsAppText } from '../config/siteConfig';
import { usePageTitle } from '../hooks/usePageTitle';
import './Checkout.css';

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
const NAME_REGEX = /^[\p{L}\p{M}\s'.-]{2,80}$/u;
const DOC_REGEX = /^[A-Za-z0-9]{5,15}$/;
const PHONE_REGEX = /^\+?[0-9]{7,15}$/;

const Checkout = () => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const { formatPrice, currency, hasRateForCurrentCurrency } = useCurrency();
  const navigate = useNavigate();

  usePageTitle('Finalizar Pedido');

  const [formData, setFormData] = useState({
    name: '',
    cedula: '',
    email: '',
    phone: '',
    address: '',
    city: ''
  });

  const [errorMsg, setErrorMsg] = useState('');
  const [pendingOrderUrl, setPendingOrderUrl] = useState(null);

  if (pendingOrderUrl) {
    return (
      <div className="checkout-empty">
        <h2>TU PEDIDO ESTÁ LISTO</h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '520px', lineHeight: 1.6 }}>
          Si WhatsApp no se abrió automáticamente (común en navegadores internos de Instagram o TikTok), pulsa el botón para enviar tu pedido:
        </p>
        <a
          href={pendingOrderUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="checkout-submit-btn"
          style={{ textDecoration: 'none', display: 'inline-block', padding: '1.1rem 2rem' }}
        >
          ABRIR PEDIDO EN WHATSAPP
        </a>
        <button
          type="button"
          className="btn-outline"
          onClick={() => {
            clearCart();
            setPendingOrderUrl(null);
            navigate('/');
          }}
        >
          YA ENVIÉ MI PEDIDO — VOLVER AL INICIO
        </button>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="checkout-empty">
        <h2>TU CARRITO ESTÁ VACÍO</h2>
        <Link to="/shop/category/new_drop" className="btn-primary">VOLVER A LA TIENDA</Link>
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setErrorMsg('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const cleanedName = sanitizeWhatsAppText(formData.name, 80);
    const cleanedDoc = formData.cedula.replace(/[\s.-]/g, '').trim();
    const cleanedEmail = formData.email.trim().slice(0, 254);
    const cleanedPhone = formData.phone.replace(/[\s()-]/g, '').trim();
    const cleanedAddress = sanitizeWhatsAppText(formData.address, 150);
    const cleanedCity = sanitizeWhatsAppText(formData.city, 60);

    if (!NAME_REGEX.test(cleanedName)) {
      setErrorMsg('Por favor ingresa un nombre válido (solo letras y espacios).');
      return;
    }

    if (!DOC_REGEX.test(cleanedDoc)) {
      setErrorMsg('Ingresa un documento de identidad válido (5 a 15 caracteres alfanuméricos).');
      return;
    }

    if (!EMAIL_REGEX.test(cleanedEmail)) {
      setErrorMsg('Por favor ingresa un correo electrónico real (ej: tu.nombre@gmail.com).');
      return;
    }

    if (!PHONE_REGEX.test(cleanedPhone)) {
      setErrorMsg('Ingresa un número de celular/WhatsApp válido (7 a 15 dígitos).');
      return;
    }

    if (cleanedAddress.length < 4 || cleanedCity.length < 2) {
      setErrorMsg('Por favor completa tu dirección de envío y ciudad.');
      return;
    }

    const effectiveCurrency = hasRateForCurrentCurrency ? currency : 'COP';
    const formatSafe = (cop) => formatPrice(cop, { allowFallbackToCOP: true });

    const lines = [
      '*NUEVO PEDIDO - LEC HOUSE*',
      '',
      '*DATOS DEL CLIENTE:*',
      `- Nombre: ${cleanedName}`,
      `- Documento: ${cleanedDoc}`,
      `- Teléfono: ${cleanedPhone}`,
      `- Correo: ${cleanedEmail}`,
      `- Dirección: ${cleanedAddress}, ${cleanedCity}`,
      '',
      '*RESUMEN DE COMPRA:*'
    ];

    cartItems.forEach(item => {
      const imagePath = item.product.images?.[0];
      // Solo permitir rutas relativas del catálogo oficial (nunca URLs externas)
      const imageUrl =
        typeof imagePath === 'string' && imagePath.startsWith('/products/')
          ? `${window.location.origin}${imagePath}`
          : '';
      const variantLabel = item.quality ? `Talla: ${item.size} | ${item.quality}` : `Talla: ${item.size}`;
      lines.push(`- ${item.quantity}x ${item.product.name} (${variantLabel}) - ${formatSafe(item.product.price * item.quantity)}`);
      if (imageUrl) {
        lines.push(`  Ver prenda: ${imageUrl}`);
      }
    });

    const totalCOP = getCartTotal();
    lines.push('');
    if (effectiveCurrency !== 'COP') {
      lines.push(`*TOTAL A PAGAR: ${formatSafe(totalCOP)} ${effectiveCurrency} (${formatCOP(totalCOP)} COP)*`);
    } else {
      lines.push(`*TOTAL A PAGAR: ${formatCOP(totalCOP)} COP*`);
    }
    lines.push('');
    lines.push('Hola, acabo de realizar este pedido en la página. ¿Me podrían indicar los datos de Bancolombia o Nequi para realizar el pago?');

    const whatsappUrl = buildWhatsAppUrl(lines.join('\n'));
    const popup = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    if (popup) {
      clearCart();
      setPendingOrderUrl(whatsappUrl);
    } else {
      // Bloqueador de popups / WebView móvil: conservar el carrito y ofrecer botón directo
      setPendingOrderUrl(whatsappUrl);
    }
  };

  return (
    <div className="checkout-container">
      <div className="checkout-grid">
        <div className="checkout-form-section">
          <h2>DATOS DE ENVÍO</h2>
          <form onSubmit={handleSubmit} className="checkout-form" noValidate>
            <div className="form-row">
              <input
                type="text"
                name="name"
                aria-label="Nombre Completo"
                autoComplete="name"
                maxLength={80}
                placeholder="Nombre Completo"
                value={formData.name}
                required
                onChange={handleChange}
              />
              <input
                type="text"
                name="cedula"
                aria-label="Cédula de Ciudadanía o Documento"
                maxLength={20}
                placeholder="Cédula o Documento"
                value={formData.cedula}
                required
                onChange={handleChange}
              />
            </div>
            <div className="form-row">
              <input
                type="email"
                name="email"
                aria-label="Correo Electrónico"
                autoComplete="email"
                maxLength={254}
                placeholder="Correo Electrónico"
                value={formData.email}
                required
                onChange={handleChange}
              />
              <input
                type="tel"
                name="phone"
                aria-label="Celular o WhatsApp"
                autoComplete="tel"
                maxLength={20}
                placeholder="Celular / WhatsApp"
                value={formData.phone}
                required
                onChange={handleChange}
              />
            </div>
            <input
              type="text"
              name="address"
              aria-label="Dirección de Envío Completa"
              autoComplete="street-address"
              maxLength={150}
              placeholder="Dirección de Envío Completa"
              value={formData.address}
              required
              onChange={handleChange}
            />
            <input
              type="text"
              name="city"
              aria-label="Ciudad o Municipio"
              autoComplete="address-level2"
              maxLength={60}
              placeholder="Ciudad / Municipio"
              value={formData.city}
              required
              onChange={handleChange}
            />

            {errorMsg && (
              <div role="alert" className="checkout-error" style={{ color: '#ff3333', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                {errorMsg}
              </div>
            )}

            <button type="submit" className="checkout-submit-btn">
              CONFIRMAR PEDIDO (VÍA WHATSAPP)
            </button>
            <p className="checkout-disclaimer">
              Al confirmar, serás redirigido a WhatsApp para finalizar tu pago por Nequi o Bancolombia. Tus datos se usan únicamente para gestionar tu envío.
            </p>
          </form>
        </div>

        <div className="checkout-summary-section">
          <h2>RESUMEN</h2>
          <div className="summary-items">
            {cartItems.map((item) => (
              <div key={`${item.product.id}-${item.size}-${item.qualityId || 'default'}`} className="summary-item">
                <div className="summary-item-info">
                  <span className="qty">{item.quantity}x</span>
                  <span className="name">
                    {item.product.name} ({item.size}{item.quality ? ` • ${item.quality}` : ''})
                  </span>
                </div>
                <div className="summary-item-price-wrapper" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  {item.product.originalPrice && (
                    <span className="price-old" style={{ textDecoration: 'line-through', color: 'var(--text-muted)', fontSize: '0.8rem', fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums' }}>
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
