export const SITE_CONFIG = {
  brandName: 'LEC HOUSE',
  siteUrl: 'https://lec-house-final.netlify.app',
  whatsappNumber: '573045753513',
  instagramUrl: 'https://www.instagram.com/lec_house_co',
  instagramHandle: '@lec_house_co',
  tiktokUrl: 'https://www.tiktok.com/@lec_house',
  tiktokHandle: '@lec_house',
  prices: {
    calidad1: 100000,
    calidad2: 70000,
    jeans: 170000
  },
  sale: {
    startIso: '2026-12-16T18:00:00-05:00',
    discounts: {
      calidad1: 20,
      calidad2: 10,
      jeans: 10
    }
  },
  maxCartQuantity: 20
};

export const formatCOP = (amount) => {
  const num = Number(amount);
  if (!Number.isFinite(num)) return '$ 0';
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0
  }).format(num);
};

export const sanitizeWhatsAppText = (value, maxLength = 200) =>
  String(value ?? '')
    .replace(/[*_~`\r\n]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);

export const buildWhatsAppUrl = (text, phone = SITE_CONFIG.whatsappNumber) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
