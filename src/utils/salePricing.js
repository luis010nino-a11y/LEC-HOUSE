import { SITE_CONFIG } from '../config/siteConfig.js';

export const SALE_START_TIMESTAMP = Date.parse(SITE_CONFIG.sale.startIso);

export const isSaleActiveAt = (nowMs = Date.now()) => nowMs >= SALE_START_TIMESTAMP;

export const getRemainingTimeParts = (nowMs = Date.now()) => {
  const diff = Math.max(0, SALE_START_TIMESTAMP - nowMs);
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    totalMs: diff,
    days,
    hours,
    minutes,
    seconds,
    isActive: diff === 0
  };
};

export const getDiscountKeyForProduct = (product, qualityId = null) => {
  if (product?.type === 'jeans') return 'jeans';
  if (qualityId === 'calidad_2') return 'calidad2';
  if (!qualityId && Array.isArray(product?.qualities)) {
    const availableQualities = product.qualities.filter(
      q => !Array.isArray(q.availableSizes) || q.availableSizes.length > 0
    );
    if (availableQualities.length === 1 && availableQualities[0]?.id === 'calidad_2') {
      return 'calidad2';
    }
  }
  return 'calidad1';
};

export const applyPercentDiscount = (basePrice, percent) => {
  const numeric = Number(basePrice);
  const pct = Number(percent);
  if (!Number.isFinite(numeric) || !Number.isFinite(pct) || pct <= 0) return numeric;
  return Math.round(numeric * (1 - pct / 100));
};

export const getEffectiveUnitPricing = (product, qualityId = null, isSaleActive = false) => {
  const matchedQuality = Array.isArray(product?.qualities) && qualityId
    ? product.qualities.find(q => q.id === qualityId)
    : null;
  const basePrice = matchedQuality ? matchedQuality.price : Number(product?.price || 0);

  if (!isSaleActive) {
    return {
      price: basePrice,
      originalPrice: null,
      discountPercent: 0
    };
  }

  const key = getDiscountKeyForProduct(product, qualityId);
  const discountPercent = SITE_CONFIG.sale.discounts[key] || 0;
  const discountedPrice = applyPercentDiscount(basePrice, discountPercent);

  return {
    price: discountedPrice,
    originalPrice: discountPercent > 0 ? basePrice : null,
    discountPercent
  };
};
