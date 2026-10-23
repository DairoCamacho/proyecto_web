import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import ServiceReservationModal from "./ServiceReservationModal";
import {
  ArrowLeft,
  Clock,
  DollarSign,
  Users,
  Star,
  CheckCircle,
  AlertTriangle,
  MessageCircle,
  Calendar,
  MapPin,
  Zap,
  Trophy,
  Shield,
  Flame,
  Target,
  Activity,
  Eye,
  X,
  ChevronLeft,
  ChevronRight,
  Info,
  Heart,
  Share2,
  Route,
  ClipboardList,
  Droplets,
  Mountain,
  Gauge,
  Truck,
  Infinity,
  ShieldCheck,
  Shirt,
  Trees,
  Waves,
  Utensils,
  Bike,
  UserCheck,
  Camera,
  Soup,
  WavesLadder,
  CircleParking,
  Bubbles,
  Cherry,
  Bird,
  Droplet,
  Baby,
  WineOff,
  CreditCard
  
} from "lucide-react";
import { specialServices, whatsappNumber } from "../data/mock";
import { useCurrency } from "../context/CurrencyContext";

// Mapeo de nombres de iconos a componentes
const iconMap = {
  Baby,
  CreditCard,
  
  WineOff,
  Droplet,
  Cherry,
  Bird,
  Shield,
  Route,
  ClipboardList,
  Droplets,
  Mountain,
  Gauge,
  Eye,
  Truck,
  Infinity,
  Flame,
  Target,
  ShieldCheck,
  Shirt,
  Users,
  Trees,
  Waves,
  Utensils,
  Bike,
  UserCheck,
  Camera,
  Zap,
  Soup,
  WavesLadder, 
  CircleParking,
  Bubbles,
  
};

const ServiceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currency, formatPrice } = useCurrency();
  const [service, setService] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [scrollY, setScrollY] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showBookingBar, setShowBookingBar] = useState(false);
  const [showHelper, setShowHelper] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Intersection Observer para animaciones on scroll
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in");
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll(".scroll-animate");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [service, activeTab]);

  useEffect(() => {
    const foundService = specialServices.find((t) => t.id === parseInt(id));
    setService(foundService);

    const handleScroll = () => {
      setScrollY(window.scrollY);
      setShowBookingBar(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [id]);

  useEffect(() => {
    const helperTimer = setTimeout(() => {
      setShowHelper(true);
      setTimeout(() => setShowMessage(true), 500);
    }, 5000);

    return () => clearTimeout(helperTimer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightboxOpen) return;

      if (e.key === "Escape") {
        setLightboxOpen(false);
      } else if (e.key === "ArrowLeft") {
        goToPrevious();
      } else if (e.key === "ArrowRight") {
        goToNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, currentImageIndex]);

  useEffect(() => {
    if (lightboxOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [lightboxOpen]);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#071925] to-black">
        <div className="text-center text-white px-4">
          <h1
            className="text-2xl md:text-3xl font-black mb-4"
            style={{ fontFamily: "Black Ops One, sans-serif" }}
          >
            SERVICIO NO ENCONTRADO
          </h1>
          <Button
            onClick={() => navigate("/")}
            className="bg-white text-[#FF5404] hover:bg-[#071925] hover:text-white border-2 border-white text-sm"
            style={{ fontFamily: "Teko, sans-serif", letterSpacing: "0.1em" }}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            VOLVER AL INICIO
          </Button>
        </div>
      </div>
    );
  }

  const handleReservation = () => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const handleWhatsAppHelp = () => {
    const message = encodeURIComponent(
      `¡Hola!👋 Necesito ayuda con: ${service.name}\n\n` +
        `Tengo algunas preguntas sobre este servicio. ¿Me pueden ayudar?`
    );
    const cleanNumber = String(whatsappNumber).replace(/\D/g, "");
    window.open(`https://wa.me/${cleanNumber}?text=${message}`, "_blank");
  };

  const handleCloseHelper = () => {
    setIsClosing(true);
    setTimeout(() => {
      setShowHelper(false);
      setShowMessage(false);
      setIsClosing(false);
    }, 300);
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Fácil":
        return "bg-green-600 hover:bg-green-700";
      case "Intermedio":
        return "bg-yellow-500 hover:bg-yellow-600";
      case "Avanzado":
        return "bg-[#FF4500] hover:bg-[#E52B00]";
      case "Extremo":
        return "bg-[#E10000] hover:bg-[#A40000]";
      default:
        return "bg-gray-600 hover:bg-gray-700";
    }
  };

  const openLightbox = (index) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const goToNext = () => {
    setCurrentImageIndex((prev) => (prev + 1) % service.gallery.length);
  };

  const goToPrevious = () => {
    setCurrentImageIndex(
      (prev) => (prev - 1 + service.gallery.length) % service.gallery.length
    );
  };

  const tabs = [
    { id: "overview", label: "RESUMEN", icon: Star },
    { id: "itinerary", label: "ITINERARIO", icon: Clock },
    { id: "included", label: "INCLUIDO", icon: CheckCircle },
    { id: "requirements", label: "REQUISITOS", icon: AlertTriangle }
  ];

  const parallaxOffset = scrollY * 0.3;

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-[#0a0a0a] to-black">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Black+Ops+One&family=Teko:wght@700&family=Barlow:wght@500;600;700&display=swap');
        
        /* Scroll Reveal Animations */
        .scroll-animate {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }

        .scroll-animate.animate-in {
          opacity: 1;
          transform: translateY(0);
        }

        .scroll-animate.fade-up {
          opacity: 0;
          transform: translateY(40px);
        }

        .scroll-animate.fade-up.animate-in {
          opacity: 1;
          transform: translateY(0);
        }

        .scroll-animate.fade-left {
          opacity: 0;
          transform: translateX(-40px);
        }

        .scroll-animate.fade-left.animate-in {
          opacity: 1;
          transform: translateX(0);
        }

        .scroll-animate.fade-right {
          opacity: 0;
          transform: translateX(40px);
        }

        .scroll-animate.fade-right.animate-in {
          opacity: 1;
          transform: translateX(0);
        }

        .scroll-animate.scale-in {
          opacity: 0;
          transform: scale(0.9);
        }

        .scroll-animate.scale-in.animate-in {
          opacity: 1;
          transform: scale(1);
        }

        .scroll-animate.rotate-in {
          opacity: 0;
          transform: rotate(-5deg) scale(0.9);
        }

        .scroll-animate.rotate-in.animate-in {
          opacity: 1;
          transform: rotate(0) scale(1);
        }

        .scroll-animate.delay-100 { transition-delay: 0.1s; }
        .scroll-animate.delay-200 { transition-delay: 0.2s; }
        .scroll-animate.delay-300 { transition-delay: 0.3s; }
        .scroll-animate.delay-400 { transition-delay: 0.4s; }
        .scroll-animate.delay-500 { transition-delay: 0.5s; }
        .scroll-animate.delay-600 { transition-delay: 0.6s; }

        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(3deg); }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        @keyframes bounce-in {
          0% { transform: scale(0) rotate(0deg); opacity: 0; }
          50% { transform: scale(1.1) rotate(5deg); }
          100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }

        @keyframes pulse-ring {
          0% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.1); opacity: 0.4; }
          100% { transform: scale(1); opacity: 0.8; }
        }

        @keyframes slide-in-message {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes fade-out {
          from { opacity: 1; transform: scale(1); }
          to { opacity: 0; transform: scale(0.8); }
        }

        .animate-float {
          animation: float 5s ease-in-out infinite;
        }

        .animate-pulse-slow {
          animation: pulse 3s ease-in-out infinite;
        }

        .animate-bounce-in {
          animation: bounce-in 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards;
        }

        .animate-pulse-ring {
          animation: pulse-ring 2s ease-in-out infinite;
        }

        .animate-slide-in-message {
          animation: slide-in-message 0.5s ease-out forwards;
        }

        .animate-fade-out {
          animation: fade-out 0.3s ease-out forwards;
        }

        /* Estilos del HeroSection */
        .metallic-card {
          background: linear-gradient(145deg, #1a1a1a, #0d0d0d);
          border: 2px solid #071925;
          transition: all 0.3s ease;
        }

        .metallic-card:hover {
          border-color: #E10000;
          box-shadow: 0 4px 20px rgba(255, 69, 0, 0.2);
          transform: translateY(-4px);
        }

        .border-card-itinerario{
          background: linear-gradient(145deg, #1a1a1a, #0d0d0d);
          border: 2px solid #071925;
          transition: all 0.3s ease;
        }

        .border-card {
          background: linear-gradient(145deg, #1a1a1a, #0d0d0d);
          border: 2px solid #071925;
          transition: all 0.3s ease;
        }

        .border-card:hover {
          border-color: #E10000;
          box-shadow: 0 4px 20px rgba(255, 69, 0, 0.2);
          transform: translateY(-4px);
        }

        .glass-overlay {
          background: rgba(0, 0, 0, 0.37);
          backdrop-filter: blur(8px);
        }

        .glass-overlay:hover {
          background: rgba(0, 0, 0, 0.37);
          backdrop-filter: blur(8px);
        }

        .glass-card {
          background: rgba(0, 0, 0, 0.37);
          backdrop-filter: blur(8px);
          border: 2px solid #071925;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .glass-card:hover {
          border-color: #E10000;
          box-shadow: 0 4px 20px rgba(255, 69, 0, 0.2);
          transform: translateY(-2px);
        }

        .feature-card {
          background: linear-gradient(145deg, #1a1a1a, #0d0d0d);
          border: 2px solid #071925;
          transition: all 0.3s ease;
          position: relative;
        }

        .price-card {
          position: relative;
          overflow: hidden;
          background: rgba(0, 0, 0, 0.37);
          backdrop-filter: blur(8px);
          border: 2px solid #071925;
        }

        .price-card::after {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(
            45deg,
            transparent,
            rgba(255, 255, 255, 0.08),
            transparent
          );
          transform: rotate(45deg);
          transition: all 0.6s ease;
        }

        .price-card:hover::after {
          left: 100%;
        }

        .price-card:hover {
          border-color: #E10000;
        }

        .tab-button {
          position: relative;
          overflow: hidden;
        }

        .tab-button::before {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, #FF5404, #E10000);
          transform: scaleX(0);
          transition: transform 0.3s ease;
        }

        .tab-button.active::before {
          transform: scaleX(1);
        }

        .lightbox-backdrop {
          background: rgba(0, 0, 0, 0.96);
          backdrop-filter: blur(12px);
        }

        .sticky-booking-bar {
          transform: translateY(100%);
          transition: transform 0.3s ease-in-out;
        }

        .sticky-booking-bar.visible {
          transform: translateY(0);
        }

        .gradient-text {
          background: linear-gradient(135deg, #FF5404 0%, #E10000 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .helper-container {
          transition: bottom 0.3s ease-in-out;
        }

        .helper-container.with-booking-bar {
          bottom: 80px !important;
        }

        @media (min-width: 768px) {
          .helper-container.with-booking-bar {
            bottom: 90px !important;
          }
        }
      `}</style>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-[9999] lightbox-backdrop">
          <button
            onClick={closeLightbox}
            className="absolute top-3 right-3 md:top-6 md:right-6 z-[10000] bg-[#FF5404] hover:bg-[#E10000] text-white p-2 md:p-3 rounded-full transition-all duration-300 transform hover:scale-110 shadow-2xl"
          >
            <X className="w-5 h-5 md:w-6 md:h-6" />
          </button>

          <div className="absolute top-3 left-3 md:top-6 md:left-6 z-[10000] glass-overlay px-3 py-1.5 md:px-4 md:py-2 rounded-full border-2 border-[#071925]">
            <span
              className="text-white font-black text-xs md:text-sm"
              style={{ fontFamily: "Teko, sans-serif" }}
            >
              {currentImageIndex + 1} / {service.gallery.length}
            </span>
          </div>

          <button
            onClick={goToPrevious}
            className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 z-[10000] bg-[#FF5404] hover:bg-[#E10000] text-white p-2 md:p-3 rounded-full transition-all duration-300 transform hover:scale-110 shadow-2xl"
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
          </button>

          <button
            onClick={goToNext}
            className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 z-[10000] bg-[#FF5404] hover:bg-[#E10000] text-white p-2 md:p-3 rounded-full transition-all duration-300 transform hover:scale-110 shadow-2xl"
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
          </button>

          <div className="flex items-center justify-center h-full w-full p-3 md:p-6">
            {(() => {
              const currentMedia = service.gallery[currentImageIndex];
              const isVideo = /\.(mp4|webm|ogg)$/i.test(currentMedia);

              return isVideo ? (
                <video
                  src={currentMedia}
                  controls
                  autoPlay
                  loop
                  className="max-w-full max-h-full rounded-lg shadow-2xl"
                >
                  Tu navegador no soporta videos.
                </video>
              ) : (
                <img
                  src={currentMedia}
                  alt={`${service.name} - Imagen ${currentImageIndex + 1}`}
                  className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                />
              );
            })()}
          </div>

          <div className="absolute bottom-3 md:bottom-6 left-1/2 -translate-x-1/2 z-[10000] flex gap-2 overflow-x-auto max-w-[90vw] px-3 py-2 glass-overlay rounded-full border-2 border-[#071925]">
            {service.gallery.map((media, index) => {
              const isVideo = /\.(mp4|webm|ogg)$/i.test(media);

              return (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`flex-shrink-0 w-10 h-10 md:w-14 md:h-14 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                    index === currentImageIndex
                      ? "border-[#FF5404] scale-110"
                      : "border-white/30 hover:border-[#FF5404] opacity-60 hover:opacity-100"
                  }`}
                >
                  {isVideo ? (
                    <video
                      src={media}
                      className="w-full h-full object-cover"
                      muted
                    />
                  ) : (
                    <img
                      src={media}
                      alt={`Thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Sticky Booking Bar */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-40 sticky-booking-bar ${
          showBookingBar ? "visible" : ""
        }`}
      >
        <div className="glass-overlay border-t-2 border-[#071925]">
          <div className="container mx-auto px-3 md:px-4 py-2 md:py-3">
            <div className="flex items-center justify-between gap-2 md:gap-4">
              <div className="flex items-center gap-2 md:gap-4 flex-1 min-w-0">
                <div className="min-w-0 flex-1">
                  <h3
                    className="text-white font-black text-xs md:text-base truncate"
                    style={{
                      fontFamily: "Teko, sans-serif",
                      letterSpacing: "0.05em"
                    }}
                  >
                    {service.name}
                  </h3>
                  <div className="flex items-center gap-1 md:gap-2 text-[10px] md:text-xs text-gray-400">
                    <Clock className="w-3 h-3 md:w-3.5 md:h-3.5 flex-shrink-0" />
                    <span className="truncate">{service.duration}</span>
                  </div>
                </div>
                <div className="hidden sm:flex items-baseline gap-1 md:gap-2">
                  <span
                    className="text-[#FF5404] font-black text-base md:text-xl whitespace-nowrap"
                    style={{ fontFamily: "Teko, sans-serif" }}
                  >
                    {formatPrice(service.price)}
                  </span>
                </div>
              </div>
              <Button
                onClick={handleReservation}
                className="glass-overlay border-2 border-[#071925] text-white hover:border-[#19DB07]  hover:bg-transparent px-3 md:px-6 py-2 md:py-2.5 text-xs md:text-sm font-black rounded-lg transition-all duration-300 whitespace-nowrap flex-shrink-0"
                style={{ fontFamily: "Teko, sans-serif", letterSpacing: "0.1em" }}
              >
                <MessageCircle className="h-3 w-3 md:h-4 md:w-4 md:mr-2" />
                <span className="hidden md:inline">RESERVAR</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative h-[70vh] sm:h-[80vh] md:h-[85vh] lg:h-screen overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-100"
          style={{
            backgroundImage: `url('${service.image}')`,
            transform: `translateY(${parallaxOffset}px) scale(1.1)`
          }}
        />

        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black"></div>

        {/* Decorative Elements */}
        <div className="hidden lg:block absolute top-20 right-20 w-24 h-24 xl:w-32 xl:h-32 bg-[#FF4500]/10 rounded-full blur-3xl animate-float"></div>
        <div
          className="hidden lg:block absolute bottom-32 left-20 w-28 h-28 xl:w-40 xl:h-40 bg-[#E10000]/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        ></div>

        <Button
          onClick={() => navigate("/")}
          className="absolute top-3 left-3 md:top-5 md:left-5 z-20 glass-overlay text-white hover:border-[#E52922] hover:shadow-[0_0_5px_rgba(255,84,4)] border-2 border-[#071925] transition-all duration-300 group text-xs md:text-sm px-3 md:px-4 py-2"
          style={{ fontFamily: "Teko, sans-serif", letterSpacing: "0.1em" }}
        >
          <ArrowLeft className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2 group-hover:-translate-x-1 transition-transform" />
          VOLVER
        </Button>

        <div className="absolute inset-0 flex items-center justify-center z-10 px-3 md:px-6 lg:px-8">
          <div className="text-center text-white max-w-5xl w-full">
            {/* Badge de Dificultad */}
            <Badge
              className={`mb-3 md:mb-5 px-3 md:px-5 py-1.5 md:py-2 text-xs md:text-sm font-black ${getDifficultyColor(
                service.difficulty
              )} border-2 border-white/40 shadow-2xl`}
              style={{ fontFamily: "Teko, sans-serif", letterSpacing: "0.15em" }}
            >
              <Flame className="inline w-3 h-3 md:w-4 md:h-4 mr-1 animate-pulse-slow" />
              {service.difficulty.toUpperCase()}
            </Badge>

            {/* Título Principal */}
            <h1
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black mb-3 md:mb-5 leading-tight drop-shadow-2xl px-2"
              style={{
                fontFamily: "Black Ops One, sans-serif",
                textShadow: "0 0 40px rgba(20, 19, 18, 0.5)"
              }}
            >
              {service.name.toUpperCase()}
            </h1>

            {/* Info Rápida */}
            <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-5 md:mb-8 px-2">
              <div className="border-card px-3 md:px-4 py-2 md:py-3 rounded-lg group hover:scale-105 transition-all">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 md:h-5 md:w-5 text-[#FF5404] group-hover:rotate-12 transition-transform flex-shrink-0" />
                  <div className="text-left">
                    <div
                      className="text-[9px] md:text-[10px] text-gray-400 uppercase"
                      style={{ fontFamily: "Teko, sans-serif" }}
                    >
                      Duración
                    </div>
                    <div
                      className="font-bold text-xs md:text-sm"
                      style={{ fontFamily: "Barlow, sans-serif" }}
                    >
                      {service.duration}
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-card px-3 md:px-4 py-2 md:py-3 rounded-lg group hover:scale-105 transition-all">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 md:h-5 md:w-5 text-[#FF5404] group-hover:scale-110 transition-transform flex-shrink-0" />
                  <div className="text-left">
                    <div
                      className="text-[9px] md:text-[10px] text-gray-400 uppercase"
                      style={{ fontFamily: "Teko, sans-serif" }}
                    >
                      Capacidad
                    </div>
                    <div
                      className="font-bold text-xs md:text-sm"
                      style={{ fontFamily: "Barlow, sans-serif" }}
                    >
                      {service.capacidad}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Pricing Cards */}
            <div className="grid grid-cols-2 gap-3 md:gap-5 max-w-xl mx-auto mb-5 md:mb-8 px-2">
              <div className="price-card relative p-3 md:p-6 rounded-xl transition-all group">
                <div className="absolute top-2 right-2 md:top-3 md:right-3">
                  <div className="w-2 h-2 md:w-2.5 md:h-2.5 bg-[#FF5404] rounded-full animate-pulse-slow"></div>
                </div>
                <div
                  className="text-[9px] md:text-xs text-[#FF5404] font-black uppercase mb-1"
                  style={{ fontFamily: "Teko, sans-serif", letterSpacing: "0.1em" }}
                >
                  {service.individual}
                </div>
                <div
                  className="text-2xl md:text-3xl lg:text-4xl text-white font-black mb-0.5 md:mb-1 group-hover:scale-110 transition-transform"
                  style={{ fontFamily: "Teko, sans-serif" }}
                >
                  {formatPrice(service.price)}
                </div>
                <div
                  className="text-gray-300 text-[9px] md:text-xs"
                  style={{ fontFamily: "Barlow, sans-serif" }}
                ></div>
              </div>

              <div className="price-card relative p-3 md:p-6 rounded-xl transition-all group">
                <div className="absolute top-2 right-2 md:top-3 md:right-3">
                  <div
                    className="w-2 h-2 md:w-2.5 md:h-2.5 bg-[#E10000] rounded-full animate-pulse-slow"
                    style={{ animationDelay: "1s" }}
                  ></div>
                </div>
                <div
                  className="text-[9px] md:text-xs text-[#E10000] font-black uppercase mb-1"
                  style={{ fontFamily: "Teko, sans-serif", letterSpacing: "0.1em" }}
                >
                  {service.pareja}
                </div>
                <div
                  className="text-2xl md:text-3xl lg:text-4xl text-white font-black mb-0.5 md:mb-1 group-hover:scale-110 transition-transform"
                  style={{ fontFamily: "Teko, sans-serif" }}
                >
                  {service.price2 && /[0-9]{2,}/.test(service.price2) ? formatPrice(service.price2) : service.price2}
                </div>
                <div
                  className="text-gray-300 text-[9px] md:text-xs"
                  style={{ fontFamily: "Barlow, sans-serif" }}
                ></div>
              </div>
            </div>

            {/* CTA Principal 
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 md:gap-4 px-2">
              <Button 
                onClick={handleReservation}
                className="w-full sm:w-auto glass-overlay border-2 border-[#071925] text-white hover:border-[#19DB07] hover:shadow-[0_0_5px_rgba(255,84,4)] hover:bg-transparent px-6 md:px-10 py-3 md:py-4 text-sm md:text-lg font-black rounded-xl transition-all duration-300 group transform hover:scale-105"
                style={{ fontFamily: 'Teko, sans-serif', letterSpacing: '0.1em' }}
              >
                <MessageCircle className="h-4 w-4 md:h-5 md:w-5 mr-2 group-hover:rotate-12 transition-transform" />
                RESERVAR AHORA
              </Button>
              
            </div>*/}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="hidden md:block absolute bottom-6 left-1/2 -translate-x-1/2 z-20 animate-bounce">
          <div className="w-5 h-8 border-2 border-white/50 rounded-full flex items-start justify-center p-1.5">
            <div className="w-1 h-1.5 bg-white rounded-full animate-pulse-slow"></div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-3 md:px-5 lg:px-8 max-w-7xl py-10 md:py-16 relative z-10">
        {/* Descripción Completa */}
        <div className="mb-10 md:mb-16 scroll-animate fade-up">
          <Card className="metallic-card rounded-xl md:rounded-2xl overflow-hidden">
            <CardContent className="p-4 md:p-8">
              <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
                <div className="w-10 h-10 md:w-14 md:h-14 bg-gradient-to-br from-[#FF5404] to-[#E10000] rounded-xl flex items-center justify-center rotate-3 flex-shrink-0">
                  <Info className="w-5 h-5 md:w-7 md:h-7 text-white" />
                </div>
                <h2
                  className="text-2xl md:text-3xl lg:text-4xl font-black text-white"
                  style={{ fontFamily: "Black Ops One, sans-serif" }}
                >
                  DESCRIPCIÓN
                </h2>
              </div>
              <p
                className="text-sm md:text-base lg:text-lg text-gray-300 leading-relaxed font-medium"
                style={{ fontFamily: "Barlow, sans-serif", lineHeight: "1.8" }}
              >
                {service.fullDescription}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs Navigation */}
        <div className="mb-2 md:mb-3 scroll-animate scale-in">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`tab-button ${
                  activeTab === tab.id ? "active" : ""
                } p-2 md:p-3 rounded-xl font-black text-xs md:text-sm transform hover:scale-105 transition-all duration-300 border-2 ${
                  activeTab === tab.id
                    ? "bg-[#FF5404] text-white shadow-2xl border-white/30"
                    : "glass-overlay text-gray-300 hover:text-white border-[#071925] hover:border-[#E52922]"
                }`}
                style={{ fontFamily: "Teko, sans-serif", letterSpacing: "0.1em" }}
              >
                <tab.icon
                  className={`h-4 w-4 md:h-5 md:w-5 mx-auto mb-1 ${
                    activeTab === tab.id ? "animate-pulse-slow" : ""
                  }`}
                />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === "overview" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 md:gap-6">
              {/* Características */}
              <div className="lg:col-span-2 scroll-animate fade-left">
                <Card className="metallic-card rounded-xl md:rounded-2xl h-full">
                  <CardHeader className="border-b border-[#071925] pb-4 md:pb-5">
                    <CardTitle
                      className="text-xl md:text-2xl font-black text-white flex items-center gap-3"
                      style={{ fontFamily: "Black Ops One, sans-serif" }}
                    >
                      <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-[#FF5404] to-[#E10000] rounded-lg flex items-center justify-center flex-shrink-0">
                        <Zap className="w-4 h-4 md:w-5 md:h-5 text-white" />
                      </div>
                      CARACTERÍSTICAS
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-4 md:pt-6 p-4 md:p-6">
                    <div className="grid gap-3 md:gap-4">
                      {service.features.map((feature, index) => {
                        const IconComponent = iconMap[feature.icon] || Zap;
                        return (
                          <div
                            key={index}
                            className={`feature-card p-3 md:p-4 rounded-lg relative scroll-animate fade-up delay-${
                              (index + 1) * 100
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 md:w-10 md:h-10 bg-[#FF5404]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                                <IconComponent className="h-4 w-4 md:h-5 md:w-5 text-[#FF5404]" />
                              </div>
                              <span
                                className="font-bold text-sm md:text-base text-white"
                                style={{ fontFamily: "Barlow, sans-serif" }}
                              >
                                {feature.text}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Galería */}
              <div className="scroll-animate fade-right">
                <Card className="metallic-card rounded-xl md:rounded-2xl h-full">
                  <CardHeader className="border-b border-[#071925] pb-4 md:pb-5">
                    <CardTitle
                      className="text-xl md:text-2xl font-black text-white flex items-center gap-3"
                      style={{ fontFamily: "Black Ops One, sans-serif" }}
                    >
                      <div className="w-8 h-8 md:w-10 md:h-10 bg-[#FF5404] rounded-lg flex items-center justify-center flex-shrink-0">
                        <Eye className="w-4 h-4 md:w-5 md:h-5 text-white" />
                      </div>
                      GALERÍA
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-4 md:pt-6 p-4 md:p-6">
                    <div className="grid grid-cols-2 gap-3 md:gap-4">
                      {service.gallery.map((media, index) => {
                        const isVideo = /\.(mp4|webm|ogg|mov)$/i.test(media);

                        return (
                          <button
                            key={index}
                            onClick={() => openLightbox(index)}
                            className={`relative overflow-hidden rounded-lg group border-2 border-[#071925] hover:border-[#FF5404] transition-all aspect-square scroll-animate scale-in delay-${
                              (index + 1) * 100
                            }`}
                          >
                            {isVideo ? (
                              <video
                                src={media}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                muted
                                loop
                                playsInline
                              />
                            ) : (
                              <img
                                src={media}
                                alt={`${service.name} - Imagen ${index + 1}`}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                              />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                              <div className="transform scale-75 group-hover:scale-100 transition-transform">
                                <Eye className="w-8 h-8 md:w-10 md:h-10 text-white drop-shadow-2xl" />
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {activeTab === "itinerary" && (
            <Card className="metallic-card rounded-xl md:rounded-2xl scroll-animate fade-up">
              <CardHeader className="border-b border-[#071925] pb-4 md:pb-5">
                <CardTitle
                  className="text-2xl md:text-3xl font-black text-center text-white flex flex-col md:flex-row items-center justify-center gap-3"
                  style={{ fontFamily: "Black Ops One, sans-serif" }}
                >
                  <Clock className="w-8 h-8 md:w-10 md:h-10 text-[#FF5404]" />
                  ITINERARIO COMPLETO
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 md:pt-10 p-4 md:p-8">
                <div className="max-w-4xl mx-auto space-y-5 md:space-y-6 relative">
                  <div className="absolute left-5 md:left-6 top-6 bottom-6 w-0.5 md:w-1 bg-gradient-to-b from-[#FF5404] via-[#E10000] to-[#FF5404] rounded-full hidden md:block"></div>

                  {service.itinerary.map((item, index) => (
                    <div
                      key={index}
                      className={`flex gap-3 md:gap-5 relative scroll-animate fade-left delay-${
                        (index + 1) * 100
                      }`}
                    >
                      <div className="flex-shrink-0 z-10">
                        <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br from-[#FF5404] to-[#E10000] flex items-center justify-center border-2 md:border-3 border-black shadow-xl transform hover:rotate-12 transition-transform">
                          <span
                            className="text-white font-black text-[9px] md:text-base text-center leading-tight px-1"
                            style={{ fontFamily: "Teko, sans-serif" }}
                          >
                            {item.time}
                          </span>
                        </div>
                      </div>
                      <div className="flex-grow">
                        <div className="border-card-itinerario p-4 md:p-6 rounded-xl hover:translate-x-1 transition-all">
                          <h4
                            className="font-black text-white text-base md:text-xl mb-2"
                            style={{
                              fontFamily: "Teko, sans-serif",
                              letterSpacing: "0.05em"
                            }}
                          >
                            {item.activity}
                          </h4>
                          <p
                            className="text-gray-300 text-xs md:text-sm leading-relaxed"
                            style={{ fontFamily: "Barlow, sans-serif" }}
                          >
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'included' && (
  <Card className="metallic-card rounded-xl md:rounded-2xl scroll-animate fade-up">
    <CardHeader className="border-b border-071925 pb-4 md:pb-5">
      <CardTitle className="text-2xl md:text-3xl font-black text-center text-white flex flex-col md:flex-row items-center justify-center gap-3" style={{ fontFamily: 'Black Ops One, sans-serif' }}>
        <CheckCircle className="w-8 h-8 md:w-10 md:h-10 text-green-500" />
        QUÉ INCLUYE
      </CardTitle>
    </CardHeader>
    <CardContent className="pt-6 md:pt-10 p-4 md:p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 max-w-5xl mx-auto">
        {service.included.map((item, index) => {
          // Si item es un objeto con icon y text, usa el icon
          // Si es solo un string, usa CheckCircle por defecto
          const IconComponent = item.icon ? iconMap[item.icon] || CheckCircle : CheckCircle
          const text = item.text || item
          
          return (
            <div key={index} className={`feature-card p-4 md:p-5 rounded-lg relative scroll-animate scale-in delay-${(index + 1) * 100}`}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-green-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <IconComponent className="h-5 w-5 md:h-6 md:w-6 text-green-400" />
                </div>
                <span className="font-bold text-sm md:text-base text-white" style={{ fontFamily: 'Barlow, sans-serif' }}>{text}</span>
              </div>
            </div>
          )
        })}
      </div>
    </CardContent>
  </Card>
)}

          {activeTab === "requirements" && (
  <Card className="metallic-card rounded-xl md:rounded-2xl scroll-animate fade-up">
    <CardHeader className="border-b border-[#071925] pb-4 md:pb-5">
      <CardTitle
        className="text-2xl md:text-3xl font-black text-center text-white flex flex-col md:flex-row items-center justify-center gap-3"
        style={{ fontFamily: "Black Ops One, sans-serif" }}
      >
        <AlertTriangle className="w-8 h-8 md:w-10 md:h-10 text-[#E10000]" />
        REQUISITOS IMPORTANTES
      </CardTitle>
    </CardHeader>
    <CardContent className="pt-6 md:pt-10 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-3 md:space-y-4">
        {service.requirements.map((requirement, index) => {
          const IconComponent = iconMap[requirement.icon] || AlertTriangle;
          return (
            <div
              key={index}
              className={`feature-card p-4 md:p-5 rounded-lg relative scroll-animate fade-right delay-${
                (index + 1) * 100
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-[#E10000]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <IconComponent className="h-5 w-5 md:h-6 md:w-6 text-[#E10000]" />
                </div>
                <span
                  className="font-bold text-sm md:text-base text-white pt-2"
                  style={{ fontFamily: "Barlow, sans-serif" }}
                >
                  {requirement.text}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </CardContent>
  </Card>
)}
        </div>

        {/* Bottom CTA */}
        <div className="relative mt-12 md:mt-20 p-6 md:p-12 bg-gradient-to-r feature-card rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden scroll-animate rotate-in">
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="absolute top-10 left-10 w-24 h-24 md:w-32 md:h-32 bg-white rounded-full blur-3xl animate-float"></div>
            <div
              className="absolute bottom-10 right-10 w-28 h-28 md:w-40 md:h-40 bg-white rounded-full blur-3xl animate-float"
              style={{ animationDelay: "2s" }}
            ></div>
          </div>

          <div className="relative z-10 text-center">
            <Flame className="w-12 h-12 md:w-16 md:h-16 text-white mx-auto mb-4 md:mb-6 animate-pulse-slow" />
            <h3
              className="text-2xl md:text-4xl lg:text-5xl font-black text-white mb-3 md:mb-4 drop-shadow-2xl"
              style={{ fontFamily: "Black Ops One, sans-serif" }}
            >
              ¿LISTO PARA LA AVENTURA?
            </h3>
            <p
              className="text-sm md:text-lg lg:text-xl text-white/95 mb-5 md:mb-8 font-bold max-w-2xl mx-auto px-2"
              style={{ fontFamily: "Barlow, sans-serif" }}
            >
              No esperes más. La adrenalina te está llamando. Reserva ahora y vive la
              experiencia más extrema de tu vida.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 px-2">
              <Button
                onClick={handleReservation}
                className="w-full sm:w-auto glass-overlay border-2 border-[#071925] text-white hover:border-[#19DB07] px-8 md:px-12 py-4 md:py-6 text-base md:text-xl  rounded-xl transform hover:scale-110 transition-all duration-300 shadow-2xl group"
                style={{ fontFamily: "Teko, sans-serif", letterSpacing: "0.1em" }}
              >
                <MessageCircle className="h-5 w-5 md:h-6 md:h-6 mr-2 md:mr-3 group-hover:rotate-12 transition-transform" />
                RESERVAR AHORA
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Help Assistant */}
      {showHelper && (
        <div
          className={`helper-container fixed right-4 md:right-6 z-50 transition-all duration-300 ${
            isClosing ? "animate-fade-out" : "animate-bounce-in"
          } ${showBookingBar ? "with-booking-bar" : "bottom-4 md:bottom-6"}`}
        >
          <div className="flex flex-col items-end gap-3">
            {/* Message Bubble */}
            {showMessage && (
              <div
                className={`${
                  isClosing ? "animate-fade-out" : "animate-slide-in-message"
                }`}
              >
                <div className="relative bg-white rounded-2xl shadow-2xl p-3 sm:p-4 w-64 sm:max-w-xs border-2 border-[#FF4500]">
                  <button
                    onClick={handleCloseHelper}
                    className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 transition-colors z-10"
                  >
                    <X className="h-3 w-3" />
                  </button>
                  <p
                    className="text-gray-800 font-bold text-xs sm:text-sm mb-1 sm:mb-2"
                    style={{ fontFamily: "Barlow, sans-serif" }}
                  >
                    ¿Necesitas ayuda con {service.name}?
                  </p>
                  <p
                    className="text-gray-600 text-xs mb-2 sm:mb-3"
                    style={{ fontFamily: "Barlow, sans-serif" }}
                  >
                    ¡Escríbenos y reserva tu aventura!
                  </p>
                  <Button
                    onClick={handleWhatsAppHelp}
                    className="w-full bg-[#25D366] hover:bg-[#20BA5A] text-white text-xs py-2 rounded-lg font-bold transition-all"
                    style={{ fontFamily: "Teko, sans-serif" }}
                  >
                    Chatear Ahora
                  </Button>
                </div>
                <div className="w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-white ml-auto mr-8 drop-shadow-lg"></div>
              </div>
            )}

            {/* Floating Button with Image */}
            <button onClick={handleWhatsAppHelp} className="relative group">
              <div className="absolute inset-0 bg-transparent rounded-full animate-pulse-ring"></div>
              <div className="relative bg-transparent p-2 rounded-full shadow-2xl transition-all transform hover:scale-110 border-4 border-white overflow-hidden">
                <img
                  src="../img/oscar.PNG"
                  alt="Asistente"
                  className="h-20 w-20 object-cover"
                />
              </div>
            </button>
          </div>
        </div>
      )}

      {/* Modales */}
      {isModalOpen && selectedService && (
        <ServiceReservationModal
          service={selectedService}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedService(null);
          }}
        />
      )}
    </div>
  );
};

export default ServiceDetail;
