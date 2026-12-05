import React from "react";
import { renderToString } from "react-dom/server";
import Navbar from "./Navbar";

jest.mock("./ThemeProvider", () => ({
  useTheme: () => ({ theme: "light", toggleTheme: jest.fn() })
}));

jest.mock("../context/CurrencyContext", () => ({
  useCurrency: () => ({
    currency: "COP",
    setCurrency: jest.fn(),
    toggleCurrency: jest.fn()
  })
}));

jest.mock("../data/mock", () => ({
  businessInfo: { name: "4 Aventuras" },
  whatsappNumber: "573000000000"
}));

test("renders the navbar with the requested dark background", () => {
  const markup = renderToString(<Navbar />);

  expect(markup).toMatch(/<nav class="[^"]*bg-\[#131313\][^"]*">/);
});

test("does not render the promotional countdown popup", () => {
  const markup = renderToString(<Navbar />);

  expect(markup).not.toContain("¡Descuento Especial!");
  expect(markup).not.toContain("promo-popup-minimized");
});

test("renders currency labels with reduced lowercase prefixes and no flags", () => {
  const markup = renderToString(<Navbar />);

  expect(markup).not.toMatch(/🇨🇴|🇺🇸|🇪🇺/u);
  [
    ["co", "COP"],
    ["us", "USD"],
    ["eu", "EUR"]
  ].forEach(([prefix, code]) => {
    expect(markup).toContain(`<span class="text-[0.85em]">${prefix}</span> ${code}`);
  });
});
