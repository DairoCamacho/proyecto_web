import React, { useEffect, useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./components/ThemeProvider";
import { CurrencyProvider } from "./context/CurrencyContext";
import { Toaster } from "./components/ui/toaster";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ToursSection from "./components/ToursSection";
import GallerySection from "./components/GallerySection";
import ContactSection from "./components/ContactSection";
import TourDetail from "./components/TourDetail";
import ServiceDetail from "./components/ServiceDetail";
import SpecialServicesSection from "./components/SpecialServicesSection";
import ScrollToTop from "./components/ScrollToTop";

import DestinationsSection from './components/DestinationsSection';


// Custom CSS for animations and extreme typography
const animationStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Anton:wght@400&family=Bebas+Neue:wght@400&family=Black+Ops+One:wght@400&display=swap');

  @keyframes fade-in-up {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes slide-in-right {
    from {
      opacity: 0;
      transform: translateX(50px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  @keyframes bounce-in {
    0% {
      opacity: 0;
      transform: scale(0.3);
    }
    50% {
      opacity: 1;
      transform: scale(1.05);
    }
    70% {
      transform: scale(0.9);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes glow {
    0%, 100% {
      text-shadow: 0 0 5px rgba(77, 77, 77, 0.5), 0 0 10px rgba(77, 77, 77, 0.3);

    }
    50% {
      text-shadow: 0 0 20px rgba(255, 84, 4, 0.8),0 0 30px rgba(255, 84, 4, 0.6);

    }
  }

  .animate-fade-in-up {
    animation: fade-in-up 0.8s ease-out forwards;
    opacity: 0;
  }

  .animate-fade-in {
    animation: fade-in 0.5s ease-out forwards;
  }

  .animate-slide-in-right {
    animation: slide-in-right 0.6s ease-out forwards;
    opacity: 0;
  }

  .animate-bounce-in {
    animation: bounce-in 0.8s ease-out forwards;
    opacity: 0;
  }

  .animate-glow {
    animation: glow 2s ease-in-out infinite;
  }

  /* Smooth scrolling */
  html {
    scroll-behavior: smooth;
  }

  /* Custom scrollbar */
  ::-webkit-scrollbar {
    width: 8px;
  }

  ::-webkit-scrollbar-track {
    background: hsl(var(--background));
  }

  ::-webkit-scrollbar-thumb {
    background: hsl(var(--orange-500, 255 97 61));
    border-radius: 4px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: hsl(var(--orange-600, 255 85 50));
  }

/* Orange (FF5404) color variables for consistency */
:root {
  --orange-50: 255 240 230;  /* muy claro, casi blanco */
  --orange-100: 255 220 200;
  --orange-200: 255 190 150;
  --orange-300: 255 160 100;
  --orange-400: 255 120 60;
  --orange-500: 255 84 4;    /* tu color principal (#FF5404) */
  --orange-500-transparent: rgba(255, 84, 4, 0.8);
  --orange-600: 220 70 4;
  --orange-700: 180 55 3;
  --orange-800: 140 45 2;
  --orange-900: 100 35 2;
  --orange-950: 60 20 1;     /* casi negro con tono naranja */
}


  .dark {
    --orange-50: 255 84 4;
    --orange-100: 255 84 4;
    --orange-200: 255 84 4;
    --orange-300: 255 84 4;
    --orange-400: 255 84 4;
    --orange-500: 255 84 4;
    --orange-600: 255 84 4;
    --orange-700: 255 84 4;
    --orange-800: 255 84 4;
    --orange-900: 255 84 4;
    --orange-950: 255 84 4;
  }

  /* Intersection Observer animations */
  .animate-on-scroll {
    opacity: 0;
    transform: translateY(50px);
    transition: all 0.8s ease-out;
  }

  .animate-on-scroll.animate-in {
    opacity: 1;
    transform: translateY(0);
  }

  /* Extreme typography effects */
  .extreme-title {
    font-family: 'Anton', sans-serif;
    text-transform: uppercase;
    letter-spacing: 4px;
    font-weight: 400;
  }

  .racing-title {
    font-family: 'Bebas Neue', sans-serif;
    text-transform: uppercase;
    letter-spacing: 2px;
  }

  .military-title {
    font-family: 'Black Ops One', sans-serif;
    text-transform: uppercase;
  }

  /* Hover effects */
  .hover-lift {
    transition: all 0.3s ease;
  }

  .hover-lift:hover {
    transform: translateY(-10px);
  }

  /* Pulse animation for CTAs */
  @keyframes extreme-pulse {
    0%, 100% {
      transform: scale(1);
      box-shadow: 0 0 0 0 rgba(255, 84, 4, 0.6);
    }
    50% {
      transform: scale(1.05);
      box-shadow: 0 0 0 20px rgba(249, 115, 22, 0);
    }
  }

  .animate-extreme-pulse {
    animation: extreme-pulse 2s infinite;
  }
`;

const Home = () => {
  const [selectedDestination, setSelectedDestination] = useState("all");

  useEffect(() => {
    // Add animation styles to head
    const style = document.createElement('style');
    style.textContent = animationStyles;
    document.head.appendChild(style);

    // Intersection Observer for scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    // Observe elements with animation class
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        <HeroSection />
        <DestinationsSection
          selectedDestination={selectedDestination}
          onSelectDestination={setSelectedDestination}
        />
        <ToursSection
          selectedDestination={selectedDestination}
          onSelectDestination={setSelectedDestination}
        />  
        <SpecialServicesSection />  
        <GallerySection />
        <ContactSection />
      </main>
      
      {/* Footer */}
      <footer className="bg-gradient-to-r from-orange-600 to-orange-700 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center font-bold text-orange-600">
              <img src="/img/logo.jpg" alt="Logo" className="w-10 h-10 object-cover rounded-lg" />
            </div>
            <span className="font-bold text-xl"> 4 AVENTURAS INTERNATIONAL</span>
          </div>
          
          <p className="text-orange-100 mb-4">
            Vive la adrenalina al máximo. Tu aventura extrema internacional te espera en Colombia, México y España.
          </p>
          
          <div className="border-t border-orange-400 pt-4 text-sm text-orange-200">
            © 2025 4 Aventuras International. Todos los derechos reservados.
          </div>
        </div>
      </footer>
      
      <Toaster />
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <CurrencyProvider>
        <BrowserRouter>
          <ScrollToTop />
          <div className="App">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/tour/:id" element={<TourDetail />} />
              <Route path="/servicio/:id" element={<ServiceDetail />} />
            </Routes>
          </div>
        </BrowserRouter>
      </CurrencyProvider>
    </ThemeProvider>
  );
}


export default App;