import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, X, Flame, Bike, Maximize2 } from "lucide-react";
import { galleryImages } from "../data/mock";

const ExtremeGallery = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const images = galleryImages || [];

  // Auto-play carousel
  useEffect(() => {
    if (!isFullscreen && images.length > 0) {
      const timer = setInterval(() => {
        handleNext();
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [activeIndex, isFullscreen, images.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "Escape" && isFullscreen) setIsFullscreen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, isFullscreen]);

  const handlePrev = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    setTimeout(() => setIsTransitioning(false), 500);
  };

  const handleNext = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    setTimeout(() => setIsTransitioning(false), 500);
  };

  const handleDotClick = (index) => {
    if (isTransitioning || index === activeIndex) return;
    setIsTransitioning(true);
    setActiveIndex(index);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  if (images.length === 0) {
    return <div className="text-white text-center py-20">No hay imágenes disponibles</div>;
  }

  return (
    <section 
      id="galeria" 
      className="py-16 md:py-20 relative overflow-hidden bg-gradient-to-b from-black via-[#0a0a0a] to-black"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Black+Ops+One&family=Teko:wght@700&family=Barlow:wght@500;600;700&display=swap');
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(3deg); }
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes pulse-border {
          0%, 100% { box-shadow: 0 0 20px rgba(255, 84, 4, 0.3); }
          50% { box-shadow: 0 0 40px rgba(255, 84, 4, 0.6); }
        }

        .animate-float { animation: float 5s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse 3s ease-in-out infinite; }
        .animate-fade-in { animation: fadeIn 0.5s ease-in-out; }
        .animate-pulse-border { animation: pulse-border 2s ease-in-out infinite; }

        .glass-overlay {
          background: rgba(0, 0, 0, 0.37);
          backdrop-filter: blur(8px);
        }

        .glass-overlay:hover {
          background: rgba(0, 0, 0, 0.37);
          backdrop-filter: blur(8px);
        }

        .metallic-card {
          background: linear-gradient(145deg, #1a1a1a, #0d0d0d);
          border: 2px solid #071925;
          transition: all 0.3s ease;
        }

        .metallic-card:hover {
          border-color: #E10000;
        }

        .thumbnail-active {
          transform: scale(1.15);
          border-color: #FF5404;
          box-shadow: 0 0 30px rgba(255, 84, 4, 0.8);
        }

        /* Custom scrollbar */
        .scrollbar-thin::-webkit-scrollbar {
          height: 6px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: #071925;
          border-radius: 10px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: #FF5404;
          border-radius: 10px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: #E10000;
        }
      `}</style>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#FF5404]/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-40 right-10 w-40 h-40 bg-[#E10000]/10 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Header */}
      <div className="container mx-auto px-4 text-center mb-10 md:mb-12 relative z-10">
        <div className="flex items-center justify-center gap-3 md:gap-4 mb-4 md:mb-5">
          <Flame className="w-6 h-6 md:w-8 md:h-8 text-[#FF5404] animate-pulse-slow" />
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-black text-white"
            style={{ 
              letterSpacing: "0.15em", 
              fontFamily: 'Black Ops One, sans-serif',
              textShadow: "0 0 30px rgba(255, 84, 4, 0.6), 4px 4px 8px rgba(0,0,0,0.8)"
            }}
          >
            PURA{" "}
            <span className="text-[#FF5404]">
              ADRENALINA
            </span>
          </h2>
          <Flame className="w-6 h-6 md:w-8 md:h-8 text-[#E52922] animate-pulse-slow" style={{animationDelay: '1.5s'}} />
        </div>
        <p className="text-sm md:text-base lg:text-lg text-gray-300 max-w-3xl mx-auto font-semibold" style={{ fontFamily: 'Barlow, sans-serif' }}>
          Descubre la emoción a través de nuestras aventuras más extremas
        </p>
      </div>

      {/* Main Gallery Container */}
      <div className="container mx-auto px-4 relative z-10">
        {/* Main Image Display - CONTENEDOR FIJO */}
        <div className="relative mb-6 md:mb-8 group">
          <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] metallic-card rounded-2xl overflow-hidden animate-pulse-border">
            {/* Contenedor de imagen con animación de fade */}
            <div className="absolute inset-0 flex items-center justify-center bg-black p-4">
              <img
                key={activeIndex}
                src={images[activeIndex].url}
                alt={images[activeIndex].alt}
                className="w-full h-full object-contain animate-fade-in"
              />
              
              {/* Image Info Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 glass-overlay border-t-2 border-[#071925]">
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="flex-1">
                    <h3 
                      className="text-lg md:text-xl lg:text-2xl font-black text-white mb-1"
                      style={{ fontFamily: 'Black Ops One, sans-serif', letterSpacing: '0.05em' }}
                    >
                      {images[activeIndex].alt}
                    </h3>
                    <div className="flex items-center gap-2 text-[#FF5404] font-bold" style={{ fontFamily: 'Teko, sans-serif' }}>
                      <span className="text-sm md:text-base">{activeIndex + 1} / {images.length}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsFullscreen(true)}
                    className="glass-overlay border-2 border-[#E10000] text-white p-2 md:p-3 rounded-lg hover:scale-110 hover:border-[#FF5404] transition-all duration-300"
                    aria-label="Ver en pantalla completa"
                  >
                    <Maximize2 className="w-4 h-4 md:w-5 md:h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={handlePrev}
            className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 glass-overlay text-white p-2 md:p-3 rounded-full border-2 border-[#071925] hover:border-[#FF5404] transition-all duration-300 hover:scale-110 z-20"
            aria-label="Imagen anterior"
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 glass-overlay text-white p-2 md:p-3 rounded-full border-2 border-[#071925] hover:border-[#FF5404] transition-all duration-300 hover:scale-110 z-20"
            aria-label="Imagen siguiente"
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
          </button>
        </div>

        {/* Thumbnails */}
        <div className="flex gap-2 md:gap-3 overflow-x-auto pb-4 px-2 scrollbar-thin">
          {images.map((image, index) => (
            <button
              key={image.id}
              onClick={() => handleDotClick(index)}
              className={`relative flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                index === activeIndex ? 'thumbnail-active' : 'border-[#071925] hover:border-[#FF5404]/50'
              }`}
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
              {index === activeIndex && (
                <div className="absolute inset-0 bg-[#FF5404]/20"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Modal */}
      {isFullscreen && (
        <div 
          className="fixed inset-0 bg-black/96 backdrop-blur-lg z-[100] flex items-center justify-center"
          onClick={() => setIsFullscreen(false)}
        >
          {/* Close Button */}
          <button
            onClick={() => setIsFullscreen(false)}
            className="fixed top-4 right-4 md:top-6 md:right-6 glass-overlay border-2 border-[#E10000] text-white p-2 md:p-3 rounded-full hover:border-[#FF5404] transition-all duration-300 z-[110] hover:scale-110"
            aria-label="Cerrar"
          >
            <X className="w-5 h-5 md:w-6 md:h-6" />
          </button>

          {/* Counter Badge */}
          <div className="fixed top-4 left-4 md:top-6 md:left-6 z-[110] glass-overlay px-4 py-2 rounded-full border-2 border-[#071925]">
            <span className="text-white font-black text-sm md:text-base" style={{ fontFamily: 'Teko, sans-serif' }}>
              {activeIndex + 1} / {images.length}
            </span>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={(e) => { e.stopPropagation(); handlePrev(); }}
            className="fixed left-4 md:left-8 top-1/2 -translate-y-1/2 glass-overlay text-white p-3 md:p-4 rounded-full border-2 border-[#071925] hover:border-[#FF5404] transition-all duration-300 z-[110] hover:scale-110"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); handleNext(); }}
            className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 glass-overlay text-white p-3 md:p-4 rounded-full border-2 border-[#071925] hover:border-[#FF5404] transition-all duration-300 z-[110] hover:scale-110"
            aria-label="Siguiente"
          >
            <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
          </button>

          {/* Image Container */}
          <div 
            className="relative max-w-[95vw] max-h-[95vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              key={`fullscreen-${activeIndex}`}
              src={images[activeIndex].url}
              alt={images[activeIndex].alt}
              className="max-w-full max-h-[90vh] w-auto h-auto object-contain rounded-lg animate-fade-in"
            />
            {/* Image Title */}
            <div className="absolute bottom-0 left-0 right-0 glass-overlay border-t-2 border-[#071925] p-4 md:p-6">
              <h3 
                className="text-xl md:text-2xl lg:text-3xl font-black text-white text-center"
                style={{ fontFamily: 'Black Ops One, sans-serif', letterSpacing: '0.05em' }}
              >
                {images[activeIndex].alt}
              </h3>
            </div>
          </div>

          {/* Thumbnail Strip in Fullscreen */}
          <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[110] flex gap-2 overflow-x-auto max-w-[90vw] px-3 py-2 glass-overlay rounded-full border-2 border-[#071925] scrollbar-thin">
            {images.map((image, index) => (
              <button
                key={image.id}
                onClick={(e) => { e.stopPropagation(); handleDotClick(index); }}
                className={`flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                  index === activeIndex 
                    ? 'border-[#FF5404] scale-110' 
                    : 'border-white/30 hover:border-[#FF5404] opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={image.url}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default ExtremeGallery;
