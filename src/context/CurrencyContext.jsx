import React, { createContext, useState, useContext, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const CurrencyContext = createContext();

export const useCurrency = () => useContext(CurrencyContext);

// Función para obtener el emoji de la bandera basado en el código ISO del país (ej. "CO", "US", "JP")
export const getFlagEmoji = (countryCode) => {
  if (!countryCode) return '🏳️';
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map(char => 127397 + char.charCodeAt());
  return String.fromCodePoint(...codePoints);
};

export const CurrencyProvider = ({ children }) => {
  const [currency, setCurrency] = useState('COP');
  const [countryCode, setCountryCode] = useState('CO');
  const [rates, setRates] = useState({ COP: 1, USD: 0.00025 }); // Valores por defecto por si falla la API
  const [loading, setLoading] = useState(true);
  const { i18n } = useTranslation();

  // 1. Obtener ubicación del usuario
  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        
        if (data.country_code) {
          setCountryCode(data.country_code);
          
          // Asignar moneda y idioma según país
          if (data.currency) setCurrency(data.currency);
          
          // Cambiar idioma automáticamente (Español para LATAM/España, Inglés para el resto)
          const esCountries = ['CO', 'MX', 'ES', 'AR', 'PE', 'CL', 'EC', 'VE', 'GT', 'CU', 'BO', 'DO', 'HN', 'PY', 'SV', 'NI', 'CR', 'PR', 'PA', 'UY', 'GQ'];
          if (esCountries.includes(data.country_code)) {
            i18n.changeLanguage('es');
          } else {
            i18n.changeLanguage('en');
          }
        }
      } catch (error) {
        console.error('Error detectando ubicación:', error);
      }
    };
    fetchLocation();
  }, []); // Solo al cargar la página

  // 2. Obtener tasas de cambio en tiempo real (Base COP)
  useEffect(() => {
    const fetchRates = async () => {
      try {
        const response = await fetch('https://api.exchangerate-api.com/v4/latest/COP');
        const data = await response.json();
        if (data && data.rates) {
          setRates(data.rates);
        }
      } catch (error) {
        console.error('Error obteniendo tasas de cambio:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchRates();
  }, []);

  // Función para formatear el precio base (que siempre está en COP en la base de datos)
  const formatPrice = (priceInCOP) => {
    if (loading) return 'Calculando...';

    // Si la moneda actual es COP, devolver directo
    if (currency === 'COP') {
      return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        maximumFractionDigits: 0
      }).format(priceInCOP);
    }

    // Convertir usando la tasa en tiempo real
    const rate = rates[currency] || 1; // Fallback
    const convertedPrice = priceInCOP * rate;

    // Dependiendo de la moneda, mostramos decimales o no
    const maxDecimals = (currency === 'JPY' || currency === 'COP') ? 0 : 2;

    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      maximumFractionDigits: maxDecimals
    }).format(convertedPrice);
  };

  // Función para cambiar manualmente el país/moneda desde el UI
  const changeGeoSettings = (newCountryCode, newCurrency) => {
    setCountryCode(newCountryCode);
    setCurrency(newCurrency);
  };

  return (
    <CurrencyContext.Provider value={{ 
      currency, 
      countryCode,
      setCurrency, 
      changeGeoSettings,
      formatPrice,
      loading
    }}>
      {children}
    </CurrencyContext.Provider>
  );
};
