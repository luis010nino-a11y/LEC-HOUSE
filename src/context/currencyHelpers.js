import { createContext, useContext } from 'react';

export const CurrencyContext = createContext();

export const useCurrency = () => useContext(CurrencyContext);

export const getFlagEmoji = (countryCode) => {
  if (typeof countryCode !== 'string' || !/^[A-Za-z]{2}$/.test(countryCode)) return '🏳️';
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map(char => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
};
