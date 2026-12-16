import { useState, useEffect, useMemo } from 'react';
import { SaleContext } from './saleHelpers';
import {
  SALE_START_TIMESTAMP,
  isSaleActiveAt,
  getRemainingTimeParts
} from '../utils/salePricing';

export const SaleProvider = ({ children }) => {
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    if (Date.now() >= SALE_START_TIMESTAMP) return undefined;

    const timerId = setInterval(() => {
      const current = Date.now();
      setNowMs(current);
      if (current >= SALE_START_TIMESTAMP) {
        clearInterval(timerId);
      }
    }, 1000);

    return () => clearInterval(timerId);
  }, []);

  const value = useMemo(() => {
    const isSaleActive = isSaleActiveAt(nowMs);
    const remaining = getRemainingTimeParts(nowMs);
    return {
      isSaleActive,
      remaining,
      saleStartTimestamp: SALE_START_TIMESTAMP
    };
  }, [nowMs]);

  return (
    <SaleContext.Provider value={value}>
      {children}
    </SaleContext.Provider>
  );
};
