import React, { createContext, useContext, useState } from "react";

const CurrencyContext = createContext();

export const EXCHANGE_RATE_COP_TO_USD = 3184;
export const EXCHANGE_RATE_COP_TO_EUR = 3576;
export const SUPPORTED_CURRENCIES = ["COP", "USD", "EUR"];

export const parseCOP = (val) => {
  if (typeof val === "number") return val;
  if (!val) return 0;
  // Remove dots, single quotes, spaces, currency symbols
  const cleaned = String(val).replace(/[^0-9]/g, "");
  return cleaned ? parseInt(cleaned, 10) : 0;
};

export const CurrencyProvider = ({ children }) => {
  const [currency, setCurrencyState] = useState(() => {
    try {
      const saved = localStorage.getItem("preferred_currency");
      return SUPPORTED_CURRENCIES.includes(saved) ? saved : "COP";
    } catch {
      return "COP";
    }
  });

  const setCurrency = (newCurrency) => {
    const valid = SUPPORTED_CURRENCIES.includes(newCurrency) ? newCurrency : "COP";
    setCurrencyState(valid);
    try {
      localStorage.setItem("preferred_currency", valid);
    } catch {
      // localStorage may fail in private mode
    }
  };

  const toggleCurrency = () => {
    setCurrency(currency === "COP" ? "USD" : currency === "USD" ? "EUR" : "COP");
  };

  // Convert an amount in COP to target currency
  const convertPrice = (copAmount, targetCurrency = currency) => {
    const cleanCOP = parseCOP(copAmount);
    if (targetCurrency === "USD") {
      return Math.round(cleanCOP / EXCHANGE_RATE_COP_TO_USD);
    }
    if (targetCurrency === "EUR") {
      return Math.round(cleanCOP / EXCHANGE_RATE_COP_TO_EUR);
    }
    return cleanCOP;
  };

  // Formats price into localized string (e.g. "$180.000 COP", "$45 USD", "€45 EUR")
  const formatPrice = (amountOrActivity, targetCurrency = currency, options = {}) => {
    const { showCode = true } = options;

    const isNumericValue = (v) => {
      if (v === undefined || v === null) return false;
      const str = String(v).trim();
      if (str === '') return false;
      const digitsOnly = str.replace(/[.,'\s$-€]/g, '');
      return /^\d+$/.test(digitsOnly);
    };

    const formatValueWithCurrency = (val, curr, showC = showCode) => {
      if (val === undefined || val === null) return "";
      const trimmed = String(val).trim();
      if (trimmed === "") return "";

      if (isNumericValue(trimmed)) {
        const num = parseInt(trimmed.replace(/[^0-9]/g, ''), 10) || 0;
        if (curr === "COP") {
          const formatted = num.toLocaleString("es-CO");
          return `$${formatted}${showC ? " COP" : ""}`;
        }
        if (curr === "USD") {
          return `$${num}${showC ? " USD" : ""}`;
        }
        if (curr === "EUR") {
          return `€${num}${showC ? " EUR" : ""}`;
        }
      }
      return trimmed;
    };

    // If passed an activity object that has priceUSD, priceEUR or couple pricing directly
    if (amountOrActivity && typeof amountOrActivity === "object") {
      if (options.isCouple || options.couple) {
        if (targetCurrency === "USD") {
          return formatValueWithCurrency(amountOrActivity.priceForCouplesUSD, "USD");
        }
        if (targetCurrency === "EUR") {
          return formatValueWithCurrency(amountOrActivity.priceForCouplesEUR, "EUR");
        }
        return formatValueWithCurrency(amountOrActivity.priceForCouplesCOP || amountOrActivity.price2, "COP");
      }
      if (targetCurrency === "USD") {
        return formatValueWithCurrency(amountOrActivity.priceUSD, "USD");
      }
      if (targetCurrency === "EUR") {
        return formatValueWithCurrency(amountOrActivity.priceEUR, "EUR");
      }
      return formatValueWithCurrency(amountOrActivity.priceCOP || amountOrActivity.price, "COP");
    }

    return formatValueWithCurrency(amountOrActivity, targetCurrency);
  };

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        toggleCurrency,
        convertPrice,
        formatPrice,
        parseCOP,
        exchangeRate: EXCHANGE_RATE_COP_TO_USD,
        exchangeRateUSD: EXCHANGE_RATE_COP_TO_USD,
        exchangeRateEUR: EXCHANGE_RATE_COP_TO_EUR,
        SUPPORTED_CURRENCIES
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return context;
};

export default CurrencyContext;
