import { useState } from 'react';
import { buildWhatsAppUrl, formatCOP, sanitizeWhatsAppText, SITE_CONFIG } from '../config/siteConfig';
import { usePageTitle } from '../hooks/usePageTitle';
import './FaqPage.css';

const FAQ_ITEMS = [
  {
    q: '¿Cuánto cuesta el envío y cuánto tarda?',
    a: 'El envío es totalmente gratis a toda Colombia. Los despachos toman entre 3 y 5 días hábiles después de confirmado el pago.'
  },
  {
    q: '¿Cuáles son los precios actuales del drop APOCALIPSIS?',
    a: `Camisetas Calidad 1 Heavyweight: ${formatCOP(SITE_CONFIG.prices.calidad1)} COP. Opciones en Calidad 2: ${formatCOP(SITE_CONFIG.prices.calidad2)} COP. Pantalones baggy: ${formatCOP(SITE_CONFIG.prices.jeans)} COP.`
  },
  {
    q: '¿Qué diferencia hay entre Calidad 1 y Calidad 2?',
    a: 'Calidad 1 es nuestra tela Heavyweight original de alto gramaje. Calidad 2 corresponde a tela alternativa disponible en referencias seleccionadas.'
  },
  {
    q: '¿Cómo funcionan los pagos?',
    a: 'Al confirmar tu pedido en el checkout te redirigimos a nuestro WhatsApp oficial para completar el pago seguro por Nequi o Bancolombia.'
  },
  {
    q: '¿Tienen cambios o devoluciones?',
    a: 'Debido a la exclusividad de nuestros drops, todas las ventas son finales. Se realizan cambios únicamente por defectos de fábrica dentro de los 7 días posteriores a la entrega.'
  }
];

const FaqPage = () => {
  usePageTitle('Preguntas Frecuentes');

  const [formData, setFormData] = useState({ name: '', question: '' });
  const [fallbackUrl, setFallbackUrl] = useState(null);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setFallbackUrl(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = sanitizeWhatsAppText(formData.name, 80);
    const question = sanitizeWhatsAppText(formData.question, 500);
    if (!name || !question) return;

    const message = `Hola LEC HOUSE, mi nombre es ${name}. Tengo la siguiente duda:\n\n"${question}"`;
    const whatsappUrl = buildWhatsAppUrl(message);
    const popup = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    if (popup) {
      setFormData({ name: '', question: '' });
    } else {
      setFallbackUrl(whatsappUrl);
    }
  };

  return (
    <div className="faq-container">
      <div className="faq-header">
        <h1 className="faq-title">PREGUNTAS FRECUENTES</h1>
        <p className="faq-subtitle">¿Tienes alguna duda sobre nuestros productos, envíos o tallas? Consulta las respuestas rápidas o escríbenos por WhatsApp.</p>
      </div>

      <div style={{ width: '100%', maxWidth: '640px', marginBottom: '3rem' }}>
        {FAQ_ITEMS.map((item) => (
          <details
            key={item.q}
            style={{
              borderBottom: '1px solid var(--border-color)',
              padding: '1.1rem 0'
            }}
          >
            <summary style={{ cursor: 'pointer', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', fontSize: '0.9rem' }}>
              {item.q}
            </summary>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.75rem', fontSize: '0.9rem', lineHeight: 1.6 }}>
              {item.a}
            </p>
          </details>
        ))}
      </div>

      <div className="faq-form-wrapper">
        <form onSubmit={handleSubmit} className="faq-form">
          <div className="faq-input-group">
            <label htmlFor="name">TU NOMBRE</label>
            <input
              type="text"
              id="name"
              name="name"
              autoComplete="name"
              maxLength={80}
              value={formData.name}
              onChange={handleChange}
              placeholder="Ingresa tu nombre completo"
              required
            />
          </div>

          <div className="faq-input-group">
            <label htmlFor="question">TU PREGUNTA</label>
            <textarea
              id="question"
              name="question"
              maxLength={500}
              value={formData.question}
              onChange={handleChange}
              placeholder="Escribe aquí tu duda en detalle..."
              rows="5"
              required
            />
          </div>

          <button type="submit" className="faq-submit-btn">
            ENVIAR POR WHATSAPP
          </button>

          {fallbackUrl && (
            <a
              href={fallbackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
              style={{ textAlign: 'center', marginTop: '0.5rem' }}
            >
              ABRIR EN WHATSAPP
            </a>
          )}
        </form>
      </div>
    </div>
  );
};

export default FaqPage;
