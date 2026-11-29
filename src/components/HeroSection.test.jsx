import React from "react";
import { renderToString } from "react-dom/server";
import HeroSection from "./HeroSection";

jest.mock("@/img/10994167.webp", () => "hero-background.webp", { virtual: true });
jest.mock("../img/10994167.webp", () => "hero-background.webp", { virtual: true });

jest.mock("../data/mock", () => ({
  businessInfo: { name: "4 Aventuras" },
  whatsappNumber: "573000000000"
}));

jest.mock("./ui/button", () => ({
  Button: ({ children, ...props }) => (
    <button {...props}>{children}</button>
  )
}));

describe("HeroSection", () => {
  test("does not render the 4 AVENTURAS INTERNATIONAL badge", () => {
    const markup = renderToString(<HeroSection />);

    expect(markup).not.toContain("glass-overlay px-4 py-2 md:px-6 md:py-3");
    expect(markup).not.toContain("4 AVENTURAS INTERNATIONAL");
  });

  test("keeps the hero title and primary actions", () => {
    const markup = renderToString(<HeroSection />);

    expect(markup).toContain("AVENTURAS");
    expect(markup).toContain("INTERNATIONAL");
    expect(markup).toContain("RESERVAR");
    expect(markup).toContain("VER TOURS");
    expect(markup).toContain("COMBOS");
  });
});
