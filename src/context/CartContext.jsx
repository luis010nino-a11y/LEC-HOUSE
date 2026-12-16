import { useState, useEffect, useCallback, useMemo } from 'react';
import { productsData } from '../data/products';
import { SITE_CONFIG } from '../config/siteConfig';
import { CartContext } from './cartHelpers';
import { useSale } from '../context/saleHelpers';
import { getEffectiveUnitPricing } from '../utils/salePricing';

const CART_STORAGE_KEY = 'lec_house_cart';

const hydrateAndValidateCartItem = (item) => {
  if (!item || !item.product || item.product.id == null) return null;

  const catalogProduct = productsData.find(p => p.id === Number(item.product.id));
  if (!catalogProduct) return null;

  const qty = Number(item.quantity);
  if (!Number.isInteger(qty) || qty < 1) return null;
  const safeQuantity = Math.min(qty, SITE_CONFIG.maxCartQuantity);

  const size = typeof item.size === 'string' ? item.size.trim() : '';
  if (!size) return null;

  if (Array.isArray(catalogProduct.qualities) && catalogProduct.qualities.length > 0) {
    const matchedQuality =
      catalogProduct.qualities.find(q => q.id === item.qualityId) ||
      catalogProduct.qualities.find(q => q.label === item.quality) ||
      catalogProduct.qualities.find(q => Array.isArray(q.availableSizes) && q.availableSizes.includes(size));

    if (!matchedQuality) return null;
    if (Array.isArray(matchedQuality.availableSizes) && !matchedQuality.availableSizes.includes(size)) {
      return null;
    }

    return {
      product: { ...catalogProduct, price: matchedQuality.price },
      size,
      qualityId: matchedQuality.id,
      quality: matchedQuality.label,
      quantity: safeQuantity
    };
  }

  if (Array.isArray(catalogProduct.availableSizes) && !catalogProduct.availableSizes.includes(size)) {
    return null;
  }

  return {
    product: catalogProduct,
    size,
    qualityId: null,
    quality: null,
    quantity: safeQuantity
  };
};

const getItemKey = (productId, size, qualityId) =>
  `${productId}-${size}-${qualityId || 'default'}`;

export const CartProvider = ({ children }) => {
  const { isSaleActive } = useSale();
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (!savedCart) return [];
      const parsed = JSON.parse(savedCart);
      if (!Array.isArray(parsed)) return [];
      return parsed.map(hydrateAndValidateCartItem).filter(Boolean);
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  const addToCart = useCallback((product, size, quality = null) => {
    if (!product || !size) return;

    const catalogProduct = productsData.find(p => p.id === product.id);
    if (!catalogProduct) return;

    const qualityId = quality?.id || null;
    let resolvedQuality = null;
    if (Array.isArray(catalogProduct.qualities) && catalogProduct.qualities.length > 0) {
      resolvedQuality = catalogProduct.qualities.find(q => q.id === qualityId) || catalogProduct.qualities[0];
      if (!resolvedQuality || (Array.isArray(resolvedQuality.availableSizes) && !resolvedQuality.availableSizes.includes(size))) {
        return;
      }
    } else if (Array.isArray(catalogProduct.availableSizes) && !catalogProduct.availableSizes.includes(size)) {
      return;
    }

    const finalQualityId = resolvedQuality?.id || null;
    const finalQualityLabel = resolvedQuality?.label || null;
    const finalProduct = resolvedQuality
      ? { ...catalogProduct, price: resolvedQuality.price }
      : catalogProduct;

    const targetKey = getItemKey(catalogProduct.id, size, finalQualityId);

    setCartItems(prev => {
      const exists = prev.find(
        item => getItemKey(item.product.id, item.size, item.qualityId) === targetKey
      );
      if (exists) {
        return prev.map(item =>
          getItemKey(item.product.id, item.size, item.qualityId) === targetKey
            ? { ...item, quantity: Math.min(item.quantity + 1, SITE_CONFIG.maxCartQuantity) }
            : item
        );
      }
      return [
        ...prev,
        {
          product: finalProduct,
          size,
          qualityId: finalQualityId,
          quality: finalQualityLabel,
          quantity: 1
        }
      ];
    });
    setIsCartOpen(true);
  }, []);

  const removeFromCart = useCallback((productId, size, qualityId = null) => {
    const targetKey = getItemKey(productId, size, qualityId);
    setCartItems(prev =>
      prev.filter(item => getItemKey(item.product.id, item.size, item.qualityId) !== targetKey)
    );
  }, []);

  const updateQuantity = useCallback((productId, size, amount, qualityId = null) => {
    const targetKey = getItemKey(productId, size, qualityId);
    setCartItems(prev =>
      prev.map(item => {
        if (getItemKey(item.product.id, item.size, item.qualityId) === targetKey) {
          const next = Math.min(Math.max(item.quantity + amount, 1), SITE_CONFIG.maxCartQuantity);
          return { ...item, quantity: next };
        }
        return item;
      })
    );
  }, []);

  const clearCart = useCallback(() => setCartItems([]), []);

  const effectiveCartItems = useMemo(() => {
    return cartItems.map((item) => {
      const baseProduct = productsData.find(p => p.id === item.product.id) || item.product;
      const pricing = getEffectiveUnitPricing(baseProduct, item.qualityId, isSaleActive);
      return {
        ...item,
        discountPercent: pricing.discountPercent,
        product: {
          ...item.product,
          price: pricing.price,
          originalPrice: pricing.originalPrice
        }
      };
    });
  }, [cartItems, isSaleActive]);

  const getCartTotal = useCallback(
    () => effectiveCartItems.reduce((total, item) => total + item.product.price * item.quantity, 0),
    [effectiveCartItems]
  );

  const value = useMemo(() => ({
    cartItems: effectiveCartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    isCartOpen,
    setIsCartOpen
  }), [effectiveCartItems, addToCart, removeFromCart, updateQuantity, clearCart, getCartTotal, isCartOpen]);

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
