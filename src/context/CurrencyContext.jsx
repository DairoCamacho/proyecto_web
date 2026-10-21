import React, { createContext, useContext, useState, useEffect } from "react";

const CurrencyContext = createContext();

export const EXCHANGE_RATE_COP_TO_USD = 4000;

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
      return saved === "USD" ? "USD" : "COP";
    } catch {
      return "COP";
    }
  });

  const setCurrency = (newCurrency) => {
    const valid = newCurrency === "USD" ? "USD" : "COP";
    setCurrencyState(valid);
    try {
      localStorage.setItem("preferred_currency", valid);
    } catch {
      // localStorage may fail in private mode
    }
  };

  const toggleCurrency = () => {
    setCurrency(currency === "COP" ? "USD" : "COP");
  };

  // Convert an amount in COP to target currency
  const convertPrice = (copAmount, targetCurrency = currency) => {
    const cleanCOP = parseCOP(copAmount);
    if (targetCurrency === "USD") {
      return Math.round(cleanCOP / EXCHANGE_RATE_COP_TO_USD);
    }
    return cleanCOP;
  };

  // Formats price into localized string (e.g. "$185.000 COP" or "$46 USD")
  const formatPrice = (amountOrActivity, targetCurrency = currency, options = {}) => {
    const { showCode = true } = options;

    // If passed an activity object that has priceUSD directly and user wants USD
    if (amountOrActivity && typeof amountOrActivity === "object") {
      if (targetCurrency === "USD" && amountOrActivity.priceUSD !== undefined) {
        return `$${amountOrActivity.priceUSD}${showCode ? " USD" : ""}`;
      }
      return formatPrice(amountOrActivity.price, targetCurrency, options);
    }

    const cleanCOP = parseCOP(amountOrActivity);
    if (targetCurrency === "USD") {
      const usdValue = Math.round(cleanCOP / EXCHANGE_RATE_COP_TO_USD);
      return `$${usdValue}${showCode ? " USD" : ""}`;
    }

    // Default COP
    const formattedCOP = cleanCOP.toLocaleString("es-CO");
    return `$${formattedCOP}${showCode ? " COP" : ""}`;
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
        exchangeRate: EXCHANGE_RATE_COP_TO_USD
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
