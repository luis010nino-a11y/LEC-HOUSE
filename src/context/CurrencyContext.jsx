import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { formatCOP } from '../config/siteConfig';
import { CurrencyContext } from './currencyHelpers';

const DEFAULT_RATES = { COP: 1, USD: 0.00025 };
const CACHE_TTL_MS = 2 * 60 * 60 * 1000; // 2 horas
const GEO_CACHE_KEY = 'lec_house_geo_cache';
const RATES_CACHE_KEY = 'lec_house_rates_cache';
const PREF_CURRENCY_KEY = 'lec_house_pref_currency';
const PREF_LANG_KEY = 'lec_house_pref_lang';

const ES_COUNTRIES = [
  'CO', 'MX', 'ES', 'AR', 'PE', 'CL', 'EC', 'VE', 'GT', 'CU',
  'BO', 'DO', 'HN', 'PY', 'SV', 'NI', 'CR', 'PR', 'PA', 'UY', 'GQ'
];

const readSessionCache = (key) => {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.ts !== 'number' || Date.now() - parsed.ts > CACHE_TTL_MS) {
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
};

const writeSessionCache = (key, data) => {
  try {
    sessionStorage.setItem(key, JSON.stringify({ ts: Date.now(), data }));
  } catch {
    // Ignore storage errors
  }
};

const sanitizeRates = (rawRates) => {
  if (!rawRates || typeof rawRates !== 'object') return {};
  const clean = {};
  for (const [code, value] of Object.entries(rawRates)) {
    if (/^[A-Z]{3}$/.test(code) && typeof value === 'number' && Number.isFinite(value) && value > 0) {
      clean[code] = value;
    }
  }
  return clean;
};

export const CurrencyProvider = ({ children }) => {
  const { i18n } = useTranslation();
  const savedCurrency = (() => {
    try {
      const c = localStorage.getItem(PREF_CURRENCY_KEY);
      return c && /^[A-Z]{3}$/.test(c) ? c : null;
    } catch {
      return null;
    }
  })();

  const savedLang = (() => {
    try {
      const l = localStorage.getItem(PREF_LANG_KEY);
      return l && ['es', 'en', 'ja', 'fr'].includes(l) ? l : null;
    } catch {
      return null;
    }
  })();

  const [currency, setCurrencyState] = useState(savedCurrency || 'COP');
  const [countryCode, setCountryCode] = useState('CO');
  const [rates, setRates] = useState(() => {
    const cached = readSessionCache(RATES_CACHE_KEY);
    return cached ? { ...DEFAULT_RATES, ...sanitizeRates(cached) } : DEFAULT_RATES;
  });
  const [loading, setLoading] = useState(() => !readSessionCache(RATES_CACHE_KEY));
  const manualCurrencyOverrideRef = useRef(!!savedCurrency);
  const manualLangOverrideRef = useRef(!!savedLang);

  useEffect(() => {
    if (savedLang && i18n.language !== savedLang) {
      i18n.changeLanguage(savedLang);
    }
  }, [i18n, savedLang]);

  useEffect(() => {
    const controller = new AbortController();

    const applyGeo = (data) => {
      if (!data || typeof data.country_code !== 'string' || !/^[A-Za-z]{2}$/.test(data.country_code)) return;
      const code = data.country_code.toUpperCase();
      setCountryCode(code);

      if (!manualCurrencyOverrideRef.current && typeof data.currency === 'string' && /^[A-Z]{3}$/.test(data.currency)) {
        setCurrencyState(data.currency);
      }

      if (!manualLangOverrideRef.current) {
        i18n.changeLanguage(ES_COUNTRIES.includes(code) ? 'es' : 'en');
      }
    };

    const cachedGeo = readSessionCache(GEO_CACHE_KEY);
    if (cachedGeo) {
      applyGeo(cachedGeo);
      return () => controller.abort();
    }

    (async () => {
      try {
        const response = await fetch('https://ipapi.co/json/', { signal: controller.signal });
        if (!response.ok) return;
        const data = await response.json();
        if (controller.signal.aborted) return;
        writeSessionCache(GEO_CACHE_KEY, data);
        applyGeo(data);
      } catch (error) {
        if (import.meta.env.DEV && error?.name !== 'AbortError') {
          console.error('Error detectando ubicación:', error);
        }
      }
    })();

    return () => controller.abort();
  }, [i18n]);

  useEffect(() => {
    if (readSessionCache(RATES_CACHE_KEY)) return undefined;

    const controller = new AbortController();
    (async () => {
      try {
        const response = await fetch('https://api.exchangerate-api.com/v4/latest/COP', { signal: controller.signal });
        if (!response.ok) return;
        const data = await response.json();
        if (!controller.signal.aborted && data?.rates) {
          const validRates = sanitizeRates(data.rates);
          writeSessionCache(RATES_CACHE_KEY, validRates);
          setRates(prev => ({ ...prev, ...validRates }));
        }
      } catch (error) {
        if (import.meta.env.DEV && error?.name !== 'AbortError') {
          console.error('Error obteniendo tasas de cambio:', error);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    })();

    return () => controller.abort();
  }, []);

  const formatPrice = useCallback((priceInCOP, { allowFallbackToCOP = false } = {}) => {
    const num = Number(priceInCOP);
    if (!Number.isFinite(num)) return '';
    if (currency === 'COP') return formatCOP(num);

    const rate = rates[currency];
    if (!rate) {
      if (allowFallbackToCOP || !loading) return formatCOP(num);
      return 'Calculando...';
    }

    const convertedPrice = num * rate;
    const maxDecimals = currency === 'JPY' || currency === 'COP' ? 0 : 2;

    try {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
        maximumFractionDigits: maxDecimals
      }).format(convertedPrice);
    } catch {
      return formatCOP(num);
    }
  }, [currency, rates, loading]);

  const setCurrency = useCallback((nextCurrency) => {
    if (typeof nextCurrency !== 'string' || !/^[A-Z]{3}$/.test(nextCurrency)) return;
    manualCurrencyOverrideRef.current = true;
    setCurrencyState(nextCurrency);
    try {
      localStorage.setItem(PREF_CURRENCY_KEY, nextCurrency);
    } catch {
      // Ignore
    }
  }, []);

  const setLanguage = useCallback((nextLang) => {
    if (!['es', 'en', 'ja', 'fr'].includes(nextLang)) return;
    manualLangOverrideRef.current = true;
    i18n.changeLanguage(nextLang);
    try {
      localStorage.setItem(PREF_LANG_KEY, nextLang);
    } catch {
      // Ignore
    }
  }, [i18n]);

  const value = useMemo(() => ({
    currency,
    countryCode,
    setCurrency,
    setLanguage,
    formatPrice,
    loading,
    hasRateForCurrentCurrency: currency === 'COP' || Boolean(rates[currency])
  }), [currency, countryCode, setCurrency, setLanguage, formatPrice, loading, rates]);

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
};
