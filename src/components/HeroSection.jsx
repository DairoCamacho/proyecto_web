import React, { useState, useEffect, useRef } from "react";
import { Button } from "./ui/button";
import { MessageCircle, Zap, Trophy, Users, Flame, Target, ArrowDown, Bike, X } from "lucide-react";
import { businessInfo, whatsappNumber } from "../data/mock";
import fondoimagen from '../img/10994167.webp';

const HeroSection = () => {
  const [scrollY, setScrollY] = useState(0);
  const [showHelper, setShowHelper] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const videoRef = useRef(null);
  const timerRef = useRef(null);

  // Array de medios (imágenes y videos)
  const mediaItems = [
    { type: 'image', src: fondoimagen, duration: 5000 },
    { type: 'video', src: 'https://res.cloudinary.com/duc41ldh9/video/upload/v1768877804/1768877258389753_r7uolc.mp4' }, // Agrega tus videos
    { type: 'image', src: 'https://images.pexels.com/photos/13890140/pexels-photo-13890140.jpeg', duration: 5000 },
    { type: 'video', src: 'https://res.cloudinary.com/duc41ldh9/video/upload/v1768877801/1768877680438437_h1t6gp.mp4' },
    { type: 'image', src: 'https://images.pexels.com/photos/18158099/pexels-photo-18158099.jpeg', duration: 5000 },
    { type: 'video', src: 'https://res.cloudinary.com/duc41ldh9/video/upload/v1768356824/IMG_0356_xfzpkr.mov' },
    { type: 'image', src: 'https://res.cloudinary.com/duc41ldh9/image/upload/v1768355247/dji_fly_20251018_111636_111_1761004369804_photo_optimized_lx2u4z.jpg', duration: 5000 },

  ];

  const currentMedia = mediaItems[currentMediaIndex];

  // Función para avanzar al siguiente medio
  const goToNext = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentMediaIndex((prev) => (prev + 1) % mediaItems.length);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  // Efecto para manejar el timer de imágenes y videos
  useEffect(() => {
    if (currentMedia.type === 'image') {
      // Para imágenes, usa el timer de 5 segundos
      timerRef.current = setTimeout(() => {
        goToNext();
      }, currentMedia.duration);
    } else if (currentMedia.type === 'video' && videoRef.current) {
      // Para videos, avanza cuando termina
      const video = videoRef.current;
      
      const handleVideoEnd = () => {
        goToNext();
      };

      video.addEventListener('ended', handleVideoEnd);
      video.play().catch(err => console.log('Error al reproducir video:', err));

      return () => {
        video.removeEventListener('ended', handleVideoEnd);
      };
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [currentMediaIndex, currentMedia]);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const helperTimer = setTimeout(() => {
      setShowHelper(true);
      setTimeout(() => setShowMessage(true), 500);
    }, 5000);
    
    return () => clearTimeout(helperTimer);
  }, []);

  const handleCloseHelper = () => {
    setIsClosing(true);
    setTimeout(() => {
      setShowHelper(false);
      setShowMessage(false);
      setIsClosing(false);
    }, 300);
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      `🔥 ¡Hola! - 4 AVENTURAS INTERNATIONAL 🔥 \n\n` +
      `👤 Estoy interesado en realizar una actividad de aventura \n` +
      `📧 Me podrían regalar información sobre sus destinos por favor \n` +
      `¡Enviado desde 4 Aventuras International! \n`);
    const cleanNumber = String(whatsappNumber).replace(/\D/g, "");
    window.open(`https://wa.me/${cleanNumber}?text=${message}`, "_blank");
  };

  const parallaxOffset = scrollY * 0.3;

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Black+Ops+One&family=Teko:wght@700&family=Barlow:wght@500;600;700&display=swap');
        
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }

        @keyframes slideIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .animate-float-slow {
          animation: floatSlow 4s ease-in-out infinite;
        }

        .animate-slide-in {
          animation: slideIn 0.6s ease-out forwards;
        }

        .animate-fade-in {
          animation: fadeIn 0.5s ease-in-out forwards;
        }

        .metallic-card {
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
          transform: translateY(-4px);
        }

        .metallic-card:hover {
          border-color: #E10000;
          transform: translateY(-4px);
        }

        .glass-overlay {
          background: rgba(0, 0, 0, 0.37);
          backdrop-filter: blur(8px);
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

        .media-container {
          position: absolute;
          inset: 0;
          transition: opacity 0.5s ease-in-out;
        }

        .media-container video,
        .media-container .bg-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      `}</style>

      {/* Background Media (Images/Videos) with Parallax */}
      <div className="absolute inset-0">
        {currentMedia.type === 'image' ? (
          <div
            key={currentMediaIndex}
            className="media-container animate-fade-in bg-cover bg-center bg-no-repeat transition-transform duration-100"
            style={{
              backgroundImage: `url(${currentMedia.src})`
            }}
          />
        ) : (
          <div key={currentMediaIndex} className="media-container animate-fade-in">
            <video
              ref={videoRef}
              src={currentMedia.src}
              muted
              playsInline
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </div>
      
      {/* Overlays */}
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black"></div>

      {/* Floating Fire Elements - Hidden on mobile */}
      <div className="hidden md:flex absolute inset-0 justify-between items-center overflow-hidden pointer-events-none">
        <Flame className="w-16 h-16 text-[#FF4500] opacity-20 animate-float-slow ml-8" />
        <Flame className="w-16 h-16 text-[#E10000] opacity-20 animate-float-slow mr-8" style={{animationDelay: '2s'}} />
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-6 py-8 text-center text-white">
        <div className="animate-slide-in">
          {/* Badge de Aventura */}
          <div className="mb-6 md:mb-8 inline-block">
            <div className="glass-overlay px-4 py-2 md:px-6 md:py-3 rounded-full border-2 border-[#071925]/100">
              <span className="text-[#FFF] font-black text-xs md:text-sm tracking-wider flex items-center justify-center" style={{ fontFamily: 'Teko, sans-serif', letterSpacing: '0.15em' }}>
                <span className="hidden sm:inline">4 AVENTURAS INTERNATIONAL</span>
                <span className="sm:hidden">4 AVENTURAS INTERNATIONAL</span>
              </span>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black mb-4 md:mb-6 leading-tight" style={{ fontFamily: 'Black Ops One, sans-serif' }}>
            <span className="block text-white drop-shadow-2xl" style={{ textShadow: '4px 4px 8px rgba(0,0,0,0.9)' }}>
              AVENTURAS
            </span>
            <span className="block text-[#FF5404] border-white/30 text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl mt-2" style={{ textShadow: '0 0 30px rgba(255, 84, 4, 0.6), 4px 4px 8px rgba(0,0,0,0.9)' }}>
              INTERNATIONAL
            </span>
          </h1>
          
          {/* Description */}
          <p className="text-sm sm:text-base md:text-lg lg:text-xl mb-8 md:mb-10 max-w-3xl mx-auto font-semibold text-gray-300 drop-shadow-lg px-4 leading-relaxed" style={{ fontFamily: 'Barlow, sans-serif', lineHeight: '1.6' }}>
            Cuatrimotos, Parapente, Kayak, Torrentismo y City Tour en los destinos más increíbles: Medellín, Cartagena, México y España. ¡La adrenalina te espera!
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center mb-12 md:mb-16 px-4">
            <Button 
              onClick={handleWhatsAppClick}
              className="w-full sm:w-auto glass-overlay border-2 border-[#071925] text-[#FFFF] hover:border-[#E52922] hover:bg-transparent hover:text-white px-8 md:px-12 py-5 md:py-6 text-base md:text-xl font-black rounded-lg transform hover:scale-105 transition-all duration-300"
              style={{ fontFamily: 'Teko, sans-serif', letterSpacing: '0.1em' }}
            >
              RESERVAR
            </Button>
            
            <Button 
              onClick={() => document.getElementById("tours").scrollIntoView({ behavior: "smooth" })}
              className="w-full sm:w-auto glass-overlay border-2 border-[#071925] text-[#FFFF] hover:border-[#E52922] hover:bg-transparent hover:text-white px-8 md:px-12 py-5 md:py-6 text-base md:text-xl font-black rounded-lg transform hover:scale-105 transition-all duration-300"
              style={{ fontFamily: 'Teko, sans-serif', letterSpacing: '0.1em' }}
            >
              VER TOURS
            </Button>
            <Button 
              onClick={() => document.getElementById("services").scrollIntoView({ behavior: "smooth" })}
              className="w-full sm:w-auto glass-overlay border-2 border-[#071925] text-[#FFFF] hover:border-[#E52922] hover:bg-transparent hover:text-white px-8 md:px-12 py-5 md:py-6 text-base md:text-xl font-black rounded-lg transform hover:scale-105 transition-all duration-300"
              style={{ fontFamily: 'Teko, sans-serif', letterSpacing: '0.1em' }}
            >
              COMBOS
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 lg:gap-8 max-w-5xl mx-auto px-4">
            <div className="border-card rounded-lg p-6 md:p-8 transform hover:scale-105 transition-all duration-300 animate-slide-in " style={{ animationDelay: '0.1s' }}>
              <div className="mb-3 md:mb-4 inline-block p-3 md:p-4 rounded-full bg-[#FF4500]/20 border-2 border-[#FF5404]">
                <Zap className="h-8 w-8 md:h-10 md:w-10 text-[#FF4500]" />
              </div>
              <div className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-2" style={{ fontFamily: 'Black Ops One, sans-serif' }}>
                4
              </div>
              <div className="text-[#FFFFF] font-bold uppercase tracking-wide text-xs md:text-sm" style={{ fontFamily: 'Barlow, sans-serif' }}>
                Aventuras Increibles
              </div>
            </div>
            
            <div className="border-card rounded-lg p-6 md:p-8 transform hover:scale-105 transition-all duration-300 animate-slide-in" style={{ animationDelay: '0.2s' }}>
              <div className="mb-3 md:mb-4 inline-block p-3 md:p-4 rounded-full bg-[#E10000]/20 border-2 border-[#E10000]">
                <Trophy className="h-8 w-8 md:h-10 md:w-10 text-[#E10000]" />
              </div>
              <div className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-2" style={{ fontFamily: 'Black Ops One, sans-serif'}}>
                100%
              </div>
              <div className="text-[#FFFF] font-bold uppercase tracking-wide text-xs md:text-sm" style={{ fontFamily: 'Barlow, sans-serif' }}>
                Adrenalina Garantizada
              </div>
            </div>
            
            <div className="border-card rounded-lg p-6 md:p-8 transform hover:scale-105 transition-all duration-300 animate-slide-in sm:col-span-3 md:col-span-1" style={{ animationDelay: '0.3s' }}>
              <div className="mb-3 md:mb-4 inline-block p-3 md:p-4 rounded-full bg-[#FF4500]/20 border-2 border-[#FF4500]">
                <Users className="h-8 w-8 md:h-10 md:w-10 text-[#FF4500]" />
              </div>
              <div className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-2" style={{ fontFamily: 'Black Ops One, sans-serif' }}>
                1000+
              </div>
              <div className=" text-[#FFF] font-bold uppercase tracking-wide text-xs md:text-sm" style={{ fontFamily: 'Barlow, sans-serif' }}>
                Aventureros Satisfechos
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Help Assistant */}
      {showHelper && (
        <div className={`fixed bottom-6 right-6 z-50 ${isClosing ? 'animate-fade-out' : 'animate-bounce-in'}`}>
          <div className="flex flex-col items-end gap-3">
            {/* Message Bubble - Desktop & Mobile */}
            {showMessage && (
              <div className={`${isClosing ? 'animate-fade-out' : 'animate-slide-in-message'}`}>
                <div className="relative bg-white rounded-2xl shadow-2xl p-3 sm:p-4 w-64 sm:max-w-xs border-2 border-[#FF4500]">
                  <button
                    onClick={handleCloseHelper}
                    className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 transition-colors z-10"
                  >
                    <X className="h-3 w-3" />
                  </button>
                  <p className="text-gray-800 font-bold text-xs sm:text-sm mb-1 sm:mb-2" style={{ fontFamily: 'Barlow, sans-serif' }}>
                    ¿Necesitas ayuda?
                  </p>
                  <p className="text-gray-600 text-xs mb-2 sm:mb-3" style={{ fontFamily: 'Barlow, sans-serif' }}>
                    ¡Escríbenos y reserva tu aventura!
                  </p>
                  <Button
                    onClick={handleWhatsAppClick}
                    className="w-full bg-[#25D366] hover:bg-[#20BA5A] text-white text-xs py-2 rounded-lg font-bold transition-all"
                    style={{ fontFamily: 'Teko, sans-serif' }}
                  >
                    Chatear Ahora
                  </Button>
                </div>
                {/* Arrow pointer */}
                <div className="w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-white ml-auto mr-8 drop-shadow-lg"></div>
              </div>
            )}

            {/* Floating Button */}
            <button
              onClick={handleWhatsAppClick}
              className="relative group"
            >
              {/* Pulse Ring */}
              <div className="absolute inset-0 bg-transparent rounded-full animate-pulse-ring"></div>
              
              {/* Main Button */}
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
    </section>
  );
};

export default HeroSection;
