import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { businessInfo, whatsappNumber } from "../data/mock";
import { useCurrency } from "../context/CurrencyContext";
import PromoPopup from "./PromoPopup"; // ← Solo una importación

const fondoimagen = 'https://res.cloudinary.com/dbfu8oxjn/image/upload/v1759980119/tire-tracks-motorcycle-car-wheel-260nw-2522366741_x9bgss.webp';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { currency, setCurrency, toggleCurrency } = useCurrency();
  const [showPromo, setShowPromo] = useState(true); // ← Solo un estado

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { name: "Inicio", id: "inicio" },
    { name: "Destinos", id: "destinos" },
    { name: "Tours", id: "tours" },
    { name: "Combos", id: "services" },
    { name: "Galería", id: "galeria" },
    { name: "Contacto", id: "contacto" }
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Black+Ops+One&family=Teko:wght@700&family=Barlow:wght@500;600;700&display=swap');

          /* Animación del botón hamburguesa */
          .hamburger {
            width: 28px;
            height: 24px;
            position: relative;
            transform: rotate(0deg);
            transition: 0.5s ease-in-out;
            cursor: pointer;
          }

          .hamburger span {
            display: block;
            position: absolute;
            height: 3px;
            width: 100%;
            background: white;
            border-radius: 9px;
            opacity: 1;
            left: 0;
            transform: rotate(0deg);
            transition: 0.25s ease-in-out;
          }

          .hamburger span:nth-child(1) {
            top: 0px;
          }

          .hamburger span:nth-child(2),
          .hamburger span:nth-child(3) {
            top: 10px;
          }

          .hamburger span:nth-child(4) {
            top: 20px;
          }

          .hamburger.open span:nth-child(1) {
            top: 10px;
            width: 0%;
            left: 50%;
          }

          .hamburger.open span:nth-child(2) {
            transform: rotate(45deg);
          }

          .hamburger.open span:nth-child(3) {
            transform: rotate(-45deg);
          }

          .hamburger.open span:nth-child(4) {
            top: 10px;
            width: 0%;
            left: 50%;
          }

          /* Hover effect para desktop */
          .nav-link {
            position: relative;
            padding: 8px 16px;
            transition: all 0.3s ease;
          }

          .nav-link::before {
            content: '';
            position: absolute;
            bottom: 0;
            left: 0;
            width: 0%;
            height: 2px;
            background: #E10000;
            transition: width 0.3s ease;
          }

          .nav-link::after {
            content: '';
            position: absolute;
            inset: 0;
            border: 2px solid #071925;
            border-radius: 8px;
            opacity: 0;
            transition: all 0.3s ease;
          }

          .nav-link:hover::before {
            width: 100%;
          }

          .nav-link:hover::after {
            opacity: 1;
            border-color: #E10000;
          }

          .nav-link:hover {
            color: #FF5404;
            transform: translateY(-2px);
          }

          /* Mobile menu slide in */
          @keyframes slideDown {
            from {
              opacity: 0;
              transform: translateY(-20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .mobile-menu {
            animation: slideDown 0.3s ease-out forwards;
          }

          .mobile-menu-item {
            position: relative;
            transition: all 0.3s ease;
          }

          .mobile-menu-item::before {
            content: '';
            position: absolute;
            left: 0;
            top: 50%;
            transform: translateY(-50%);
            width: 0;
            height: 80%;
            background: #E10000;
            border-radius: 0 4px 4px 0;
            transition: width 0.3s ease;
          }

          .mobile-menu-item:hover::before {
            width: 4px;
          }

          .mobile-menu-item:hover {
            padding-left: 24px;
            background: rgba(225, 0, 0, 0.1);
          }
        `}</style>

        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-[#E10000] rounded-lg flex items-center justify-center font-bold text-white text-xl overflow-hidden border-2 border-white/30">
                <img src="/img/logo.jpg" alt="Logo" className="w-full h-full object-cover" />
              </div>
              <span 
                className="font-bold text-xl text-white hidden sm:block"
                style={{ fontFamily: 'Teko, sans-serif', letterSpacing: '0.05em' }}
              >
                {businessInfo.name}
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="nav-link text-white font-bold"
                  style={{ fontFamily: 'Barlow, sans-serif' }}
                >
                  {item.name}
                </button>
              ))}

              {/* Selector Multidivisa Desktop */}
              <div className="ml-4 flex items-center bg-black/60 border border-white/20 rounded-full p-1 text-xs">
                <button
                  type="button"
                  onClick={() => setCurrency("COP")}
                  className={`px-3 py-1 rounded-full font-bold transition-all ${
                    currency === "COP"
                      ? "bg-[#FF5404] text-white shadow"
                      : "text-gray-300 hover:text-white"
                  }`}
                  style={{ fontFamily: 'Barlow, sans-serif' }}
                  title="Moneda: Peso Colombiano"
                >
                  🇨🇴 COP
                </button>
                <button
                  type="button"
                  onClick={() => setCurrency("USD")}
                  className={`px-3 py-1 rounded-full font-bold transition-all ${
                    currency === "USD"
                      ? "bg-[#FF5404] text-white shadow"
                      : "text-gray-300 hover:text-white"
                  }`}
                  style={{ fontFamily: 'Barlow, sans-serif' }}
                  title="Currency: US Dollar"
                >
                  🇺🇸 USD
                </button>
                <button
                  type="button"
                  onClick={() => setCurrency("EUR")}
                  className={`px-3 py-1 rounded-full font-bold transition-all ${
                    currency === "EUR"
                      ? "bg-[#FF5404] text-white shadow"
                      : "text-gray-300 hover:text-white"
                  }`}
                  style={{ fontFamily: 'Barlow, sans-serif' }}
                  title="Moneda: Euro"
                >
                  🇪🇺 EUR
                </button>
              </div>
            </div>

            {/* Mobile Controls: Currency Switcher & Hamburguesa animada */}
            <div className="md:hidden flex items-center space-x-2">
              <button
                type="button"
                onClick={toggleCurrency}
                className="px-2.5 py-1 rounded-full bg-black/60 border border-white/30 text-white font-bold text-xs flex items-center space-x-1 hover:border-[#FF5404] transition-colors"
                style={{ fontFamily: 'Barlow, sans-serif' }}
                title="Cambiar divisa COP / USD / EUR"
              >
                <span>
                  {currency === "COP" ? "🇨🇴 COP" : currency === "USD" ? "🇺🇸 USD" : "🇪🇺 EUR"}
                </span>
              </button>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                aria-label="Toggle menu"
              >
                <div className={`hamburger ${isMobileMenuOpen ? 'open' : ''}`}>
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div 
              className="md:hidden backdrop-blur-md border-t border-white/10 mobile-menu"
              style={{
                backgroundImage: `linear-gradient(rgba(7, 25, 37, 0.95), rgba(7, 25, 37, 0.95)), url(${fondoimagen})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              <div className="px-2 pt-2 pb-3 space-y-2">
                {navItems.map((item, index) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="mobile-menu-item block w-full text-left px-4 py-3 text-white font-bold rounded-lg transition-all duration-300"
                    style={{ 
                      fontFamily: 'Barlow, sans-serif',
                      animationDelay: `${index * 0.1}s`
                    }}
                  >
                    {item.name}
                  </button>
                ))}

                {/* Mobile Currency Bar */}
                <div className="pt-2 px-2 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-gray-300 font-semibold" style={{ fontFamily: 'Barlow, sans-serif' }}>
                    Moneda / Currency:
                  </span>
                  <div className="flex items-center space-x-1.5">
                    <button
                      type="button"
                      onClick={() => setCurrency("COP")}
                      className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all ${
                        currency === "COP"
                          ? "bg-[#FF5404] text-white"
                          : "bg-white/10 text-gray-300"
                      }`}
                    >
                      🇨🇴 COP
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrency("USD")}
                      className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all ${
                        currency === "USD"
                          ? "bg-[#FF5404] text-white"
                          : "bg-white/10 text-gray-300"
                      }`}
                    >
                      🇺🇸 USD
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrency("EUR")}
                      className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all ${
                        currency === "EUR"
                          ? "bg-[#FF5404] text-white"
                          : "bg-white/10 text-gray-300"
                      }`}
                    >
                      🇪🇺 EUR
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
      
      {showPromo && (
  <PromoPopup
    durationMinutes={10} 
    discount="10%"
    mainTitle="¡Descuento Especial!"
    subtitle="Tours en Cuatrimotos"
    limitedText="¡Solo por los próximos 10 minutos!"
    backgroundImage="https://ik.imagekit.io/yd0kfa9qd/WhatsApp%20Image%202025-03-29%20at%209.59.31%20AM.jpeg"
    overlayOpacity={0.8}
    whatsappNumber={whatsappNumber}
    whatsappMessage="¡Hola! 🏁 Quiero la oferta del {discount} en tours"
    buttonText="¡Reservar Ahora!"
    persistCountdown={true} 
    onClose={() => setShowPromo(false)}
    autoMinimize={true}
    minimizeDelay={8000}
  />
)}

    </>
  );
};

export default Navbar;
