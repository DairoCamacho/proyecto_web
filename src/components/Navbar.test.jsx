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

test("does not render the promotional countdown popup", () => {
  const markup = renderToString(<Navbar />);

  expect(markup).not.toContain("¡Descuento Especial!");
  expect(markup).not.toContain("promo-popup-minimized");
});
