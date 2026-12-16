import { productsData } from './products.js';
import { SITE_CONFIG, formatCOP } from '../config/siteConfig.js';
import { isSaleActiveAt, applyPercentDiscount } from '../utils/salePricing.js';

export const getBotResponse = (userInput, currencyFormatFunc, nowMs = Date.now()) => {
  const format = typeof currencyFormatFunc === 'function' ? currencyFormatFunc : formatCOP;
  const text = String(userInput || '').slice(0, 300).toLowerCase();
  const saleActive = isSaleActiveAt(nowMs);

  const dropShirts = productsData.filter(p => p.category === 'new_drop' && p.type === 'tshirt');
  const dropJeans = productsData.filter(p => p.category === 'new_drop' && p.type === 'jeans');
  const availableShirts = dropShirts.filter(p =>
    Array.isArray(p.qualities)
      ? p.qualities.some(q => q.availableSizes.length > 0)
      : p.availableSizes.length > 0
  );
  const quality2Names = dropShirts
    .filter(p => Array.isArray(p.qualities) && p.qualities.some(q => q.id === 'calidad_2' && q.availableSizes.length > 0))
    .map(p => p.name);

  const baseCalidad1 = SITE_CONFIG.prices.calidad1;
  const baseCalidad2 = SITE_CONFIG.prices.calidad2;
  const baseJean = SITE_CONFIG.prices.jeans;

  const { discounts } = SITE_CONFIG.sale;
  const calidad1Price = saleActive ? applyPercentDiscount(baseCalidad1, discounts.calidad1) : baseCalidad1;
  const calidad2Price = saleActive ? applyPercentDiscount(baseCalidad2, discounts.calidad2) : baseCalidad2;
  const jeanPrice = saleActive ? applyPercentDiscount(baseJean, discounts.jeans) : baseJean;

  if (/(hola|buenas|saludos|hey|que tal)/.test(text)) {
    return '¡Bienvenido a Lec House! ✦ ¿En qué puedo ayudarte? Puedes preguntarme por el nuevo drop APOCALIPSIS, precios, descuentos, calidades, envíos o tallas.';
  }

  if (/(descuento|promo|oferta|contador|hora)/.test(text)) {
    if (saleActive) {
      return `¡Los descuentos ya están activos! Camisetas Calidad 1 con ${discounts.calidad1}% OFF (${format(calidad1Price)}), Calidad 2 con ${discounts.calidad2}% OFF (${format(calidad2Price)}) y pantalones con ${discounts.jeans}% OFF (${format(jeanPrice)}).`;
    }
    return `Hoy a las 6:00 PM (hora Bogotá, Colombia) activamos los descuentos en toda la web: ${discounts.calidad1}% OFF en camisetas Calidad 1, ${discounts.calidad2}% OFF en Calidad 2 y ${discounts.jeans}% OFF en pantalones.`;
  }

  if (/(calidad|tela)/.test(text)) {
    const refs = quality2Names.length > 0 ? ` (${quality2Names.join(' y ')})` : '';
    return `Nuestras camisetas Calidad 1 Heavyweight están en ${format(calidad1Price)}. En diseños seleccionados${refs} también tenemos Calidad 2 en tela alternativa a ${format(calidad2Price)}.`;
  }

  if (/(apocalipsis|nuevo drop|new drop|coleccion|colección)/.test(text)) {
    return `Nuestro nuevo drop APOCALIPSIS incluye ${availableShirts.length} camisetas disponibles (Calidad 1 a ${format(calidad1Price)} y Calidad 2 a ${format(calidad2Price)}) y ${dropJeans.length} pantalones baggy a ${format(jeanPrice)}.`;
  }

  if (/(pago|nequi|bancolombia|transferencia|comprar|pagar)/.test(text)) {
    return 'Al finalizar tu compra en el carrito te redirigimos directamente a nuestro WhatsApp para completar el pago de forma segura vía Nequi o Bancolombia.';
  }

  if (/(envio|envío|tiempo|demora|llega|domicilio|shipping)/.test(text)) {
    return 'Hacemos envíos totalmente gratis a toda Colombia. Los despachos toman de 3 a 5 días hábiles. Para envíos internacionales, ponte en contacto directo con nosotros.';
  }

  if (/(talla|size|fit|medida|queda)/.test(text)) {
    return 'Nuestras camisetas tienen silueta OVERSIZED / Boxy Fit (S, M, L, XL) y nuestros pantalones tienen corte Baggy / Wide-Leg (6, 8, 12, 14). Puedes consultar la Guía de Tallas en cada prenda.';
  }

  if (/(quien|marca|lec house|concepto)/.test(text)) {
    return 'Somos LEC HOUSE. Hacemos piezas para personas que no pertenecen a este mundo. Calidad pesada, diseño exclusivo y estética cruda.';
  }

  if (/(precio|vale|cuesta|cuanto|camiseta|jean|pantalon|pantalón|hoodie|buzo|pant|cargo)/.test(text)) {
    if (text.includes('jean') || text.includes('pant') || text.includes('cargo')) {
      return `Los pantalones del nuevo drop APOCALIPSIS cuestan ${format(jeanPrice)}.`;
    }
    if (text.includes('camiseta') || text.includes('shirt') || text.includes('tee')) {
      return `Las camisetas Calidad 1 cuestan ${format(calidad1Price)} y las opciones en Calidad 2 cuestan ${format(calidad2Price)}.`;
    }
    if (text.includes('hoodie') || text.includes('buzo')) {
      return `En el drop actual APOCALIPSIS tenemos camisetas Calidad 1 a ${format(calidad1Price)} y pantalones a ${format(jeanPrice)}. Por el momento no tenemos hoodies en stock.`;
    }
    const promoNote = saleActive
      ? ' (ya con descuento aplicado)'
      : ' (los descuentos se activan hoy a las 6:00 PM hora Bogotá)';
    return `En el drop APOCALIPSIS nuestras camisetas Calidad 1 cuestan ${format(calidad1Price)}, Calidad 2 ${format(calidad2Price)} y los pantalones ${format(jeanPrice)}${promoNote}. ¿Buscas alguna prenda en específico?`;
  }

  if (/(gracias|vale|ok|perfecto)/.test(text)) {
    return '¡A ti! Si necesitas ayuda para elegir tu talla o pieza del drop, aquí estaré.';
  }

  return 'No estoy 100% seguro de entender. ✦ Puedes navegar por nuestro menú superior para ver el drop APOCALIPSIS, o preguntarme sobre precios, descuentos, tallas y envíos.';
};
