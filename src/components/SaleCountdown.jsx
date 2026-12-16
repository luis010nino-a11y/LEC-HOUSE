import { useSale } from '../context/saleHelpers';
import { useCurrency } from '../context/currencyHelpers';
import { SITE_CONFIG } from '../config/siteConfig';
import { applyPercentDiscount } from '../utils/salePricing';
import './SaleCountdown.css';

const pad2 = (n) => String(n).padStart(2, '0');

const SaleCountdown = () => {
  const { isSaleActive, remaining } = useSale();
  const { formatPrice } = useCurrency();

  const { prices, sale } = SITE_CONFIG;

  if (isSaleActive) {
    const calidad1Sale = applyPercentDiscount(prices.calidad1, sale.discounts.calidad1);
    const calidad2Sale = applyPercentDiscount(prices.calidad2, sale.discounts.calidad2);
    const jeansSale = applyPercentDiscount(prices.jeans, sale.discounts.jeans);

    return (
      <div className="sale-countdown-wrapper">
        <section className="sale-countdown-card sale-active" aria-label="Descuentos activos">
          <div className="sale-countdown-top">
            <div className="sale-status-pill">
              <span className="sale-dot" aria-hidden="true" />
              <span>DESCUENTOS ACTIVOS AHORA</span>
            </div>
            <span className="sale-tz-tag">ENVÍO GRATIS A TODA COLOMBIA</span>
          </div>

          <h2 className="sale-countdown-title">TODA LA TIENDA EN DESCUENTO</h2>

          <div className="sale-active-chips">
            <div className="sale-active-chip">
              <span className="sale-chip-label">CALIDAD 1 (-{sale.discounts.calidad1}%):</span>
              <span className="sale-chip-price">{formatPrice(calidad1Sale)}</span>
              <span className="sale-chip-old">{formatPrice(prices.calidad1)}</span>
            </div>
            <div className="sale-active-chip">
              <span className="sale-chip-label">CALIDAD 2 (-{sale.discounts.calidad2}%):</span>
              <span className="sale-chip-price">{formatPrice(calidad2Sale)}</span>
              <span className="sale-chip-old">{formatPrice(prices.calidad2)}</span>
            </div>
            <div className="sale-active-chip">
              <span className="sale-chip-label">JEANS (-{sale.discounts.jeans}%):</span>
              <span className="sale-chip-price">{formatPrice(jeansSale)}</span>
              <span className="sale-chip-old">{formatPrice(prices.jeans)}</span>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="sale-countdown-wrapper">
      <section className="sale-countdown-card" aria-label="Cuenta regresiva de descuentos">
        <div className="sale-countdown-top">
          <div className="sale-status-pill">
            <span className="sale-dot" aria-hidden="true" />
            <span>PRÓXIMO DESCUENTO • HOY 6:00 PM (HORA BOGOTÁ, COL)</span>
          </div>
          <span className="sale-tz-tag">UTC-05:00</span>
        </div>

        <h2 className="sale-countdown-title">DESCUENTOS EN TODA LA TIENDA EN:</h2>

        <div className="countdown-grid" role="timer" aria-live="off">
          {remaining.days > 0 && (
            <>
              <div className="countdown-box">
                <span className="countdown-value">{pad2(remaining.days)}</span>
                <span className="countdown-label">DÍAS</span>
              </div>
              <span className="countdown-sep" aria-hidden="true">:</span>
            </>
          )}
          <div className="countdown-box">
            <span className="countdown-value">{pad2(remaining.hours)}</span>
            <span className="countdown-label">HORAS</span>
          </div>
          <span className="countdown-sep" aria-hidden="true">:</span>
          <div className="countdown-box">
            <span className="countdown-value">{pad2(remaining.minutes)}</span>
            <span className="countdown-label">MIN</span>
          </div>
          <span className="countdown-sep" aria-hidden="true">:</span>
          <div className="countdown-box">
            <span className="countdown-value">{pad2(remaining.seconds)}</span>
            <span className="countdown-label">SEG</span>
          </div>
        </div>

        <div className="sale-teaser-chips">
          <span className="sale-teaser-chip">CAMISETAS CALIDAD 1 • {sale.discounts.calidad1}% OFF</span>
          <span className="sale-teaser-chip">CAMISETAS CALIDAD 2 • {sale.discounts.calidad2}% OFF</span>
          <span className="sale-teaser-chip">PANTALONES JEANS • {sale.discounts.jeans}% OFF</span>
        </div>

        <p className="sale-countdown-note">
          Los descuentos se verán reflejados automáticamente en toda la web a las 6:00 PM hora Colombia.
        </p>
      </section>
    </div>
  );
};

export default SaleCountdown;
