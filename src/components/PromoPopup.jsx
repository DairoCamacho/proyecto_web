import React, { useState, useEffect } from "react";
import { X, Maximize2, MessageCircle } from "lucide-react";

const PromoPopup = ({ 
  durationMinutes = 10, 
  discount = "10%",
  mainTitle = "¡Descuento Especial!",
  subtitle = "Tours en Cuatrimotos",
  limitedText = "Oferta por Tiempo Limitado",
  backgroundImage = null,
  backgroundGradient = "linear-gradient(180deg, #8B0000 0%, #E10000 50%, #FF5404 100%)",
  overlayOpacity = 0.85,
  whatsappNumber = "34632393332",
  whatsappMessage = "¡Hola! Quiero aprovechar la oferta del {discount} en tours",
  buttonText = "¡Reservar Ahora!",
  onClose,
  autoMinimize = true,
  minimizeDelay = 8000,
  persistCountdown = true // ← Si quieres que persista al recargar página
}) => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [isMinimized, setIsMinimized] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [endTime, setEndTime] = useState(null);

  // Inicializar el tiempo de finalización
  useEffect(() => {
    const storageKey = 'promo-countdown-end';
    
    if (persistCountdown) {
      // Intentar recuperar de localStorage
      const savedEndTime = localStorage.getItem(storageKey);
      
      if (savedEndTime) {
        const savedDate = new Date(savedEndTime);
        const now = new Date();
        
        // Si aún no ha expirado, usar el tiempo guardado
        if (savedDate > now) {
          setEndTime(savedDate);
        } else {
          // Si ya expiró, crear nuevo countdown
          const newEndTime = new Date(now.getTime() + durationMinutes * 60 * 1000);
          setEndTime(newEndTime);
          localStorage.setItem(storageKey, newEndTime.toISOString());
        }
      } else {
        // No hay tiempo guardado, crear nuevo
        const now = new Date();
        const newEndTime = new Date(now.getTime() + durationMinutes * 60 * 1000);
        setEndTime(newEndTime);
        localStorage.setItem(storageKey, newEndTime.toISOString());
      }
    } else {
      // Sin persistencia, siempre crear nuevo countdown
      const now = new Date();
      const newEndTime = new Date(now.getTime() + durationMinutes * 60 * 1000);
      setEndTime(newEndTime);
    }
  }, [durationMinutes, persistCountdown]);

  // Auto-minimizar
  useEffect(() => {
    if (autoMinimize) {
      const timer = setTimeout(() => {
        setIsMinimized(true);
      }, minimizeDelay);
      return () => clearTimeout(timer);
    }
  }, [autoMinimize, minimizeDelay]);

  // Calcular tiempo restante
  useEffect(() => {
    if (!endTime) return;

    const calculateTimeLeft = () => {
      const difference = endTime - new Date();
      
      if (difference > 0) {
        const totalHours = Math.floor(difference / (1000 * 60 * 60));
        setTimeLeft({
          hours: totalHours,
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      } else {
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
        // Opcional: cerrar automáticamente cuando llegue a 0
        // setIsVisible(false);
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [endTime]);

  const handleWhatsAppClick = () => {
    const message = whatsappMessage.replace('{discount}', discount);
    const encodedMessage = encodeURIComponent(message);
    const cleanNumber = String(whatsappNumber).replace(/\D/g, "");
    const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleClose = () => {
    setIsVisible(false);
    if (onClose) onClose();
  };

  if (!isVisible) return null;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Montserrat:wght@700;800;900&family=Inter:wght@600;700&display=swap');

        @keyframes popupBounce {
          0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5);
          }
          60% {
            transform: translate(-50%, -50%) scale(1.1);
          }
          80% {
            transform: translate(-50%, -50%) scale(0.95);
          }
          100% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
        }

        @keyframes slideToCorner {
          from {
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 380px;
          }
          to {
            top: auto;
            bottom: 20px;
            right: 20px;
            left: auto;
            transform: scale(0.7);
            width: 280px;
          }
        }

        
        .promo-popup-center {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 9999;
          animation: popupBounce 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }

        .promo-popup-minimized {
          position: fixed;
          bottom: 20px;
          right: 20px;
          z-index: 9999;
          animation: slideToCorner 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .promo-card {
          animation: flashBorder 2.5s ease-in-out infinite;
        }

        .discount-text {
          font-family: 'Anton', sans-serif;
          text-shadow: 
            0 3px 0 rgba(0, 0, 0, 0.3),
            0 6px 20px rgba(0, 0, 0, 0.4);
          letter-spacing: 0.05em;
        }

        .title-text {
          font-family: 'Montserrat', sans-serif;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
        }

        .countdown-box {
          background: rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(10px);
          border: 2px solid rgba(255, 255, 255, 0.3);
        }
          .countdown-box-1 {
          background: rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(10px);
          border: 2px solid rgba(10, 194, 50, 0.76);

        }

        .countdown-number {
          font-family: 'Montserrat', sans-serif;
          font-weight: 900;
        }

        .shine-effect {
          position: relative;
          overflow: hidden;
        }

        .shine-effect::after {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(
            45deg,
            transparent 30%,
            rgba(255, 255, 255, 0.3) 50%,
            transparent 70%
          );
          animation: shine 3s infinite;
        }

        @keyframes shine {
          0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
          100% { transform: translateX(100%) translateY(100%) rotate(45deg); }
        }

        .whatsapp-btn {
          font-family: 'Inter', sans-serif;
          transition: all 0.3s ease;
        }

        .whatsapp-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(37, 211, 102, 0.4);
        }

        .whatsapp-btn:active {
          transform: translateY(0);
        }
      `}</style>

      {/* Backdrop */}
      {!isMinimized && (
        <div 
          className="fixed inset-0 z-[9998] bg-black/70 backdrop-blur-sm"
          onClick={() => setIsMinimized(true)}
        />
      )}

      {/* Modal */}
      <div 
        className={`
          ${isMinimized ? 'promo-popup-minimized' : 'promo-popup-center'}
          ${isMinimized ? 'w-[280px]' : 'w-[95%] max-w-[380px]'}
        `}
      >
        <div 
          className={`
            relative rounded-3xl overflow-hidden promo-card
            ${isMinimized ? 'rounded-2xl' : ''}
          `}
          style={{
            background: backgroundImage 
              ? `url(${backgroundImage})`
              : backgroundGradient,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        >
          {/* Botón cerrar */}
          <button
            onClick={handleClose}
            className="absolute top-3 right-3 z-20 bg-black/30 hover:bg-black/50 backdrop-blur-sm text-white p-2 rounded-full transition-all duration-200 hover:scale-110"
            aria-label="Cerrar"
          >
            <X size={18} />
          </button>

          {/* Botón maximizar cuando está minimizado */}
          {isMinimized && (
            <button
              onClick={() => setIsMinimized(false)}
              className="absolute top-3 right-12 z-20 bg-black/30 hover:bg-black/50 backdrop-blur-sm text-white p-2 rounded-full transition-all duration-200 hover:scale-110"
              aria-label="Maximizar"
            >
              <Maximize2 size={18} />
            </button>
          )}

          {/* Contenido */}
          <div className={`${isMinimized ? 'p-4' : 'px-6 py-8'} text-center relative z-10`}>
            
            {/* Título principal */}
            {!isMinimized && (
              <div className="mb-4">
                <h2 
                  className="title-text text-white text-2xl sm:text-3xl font-black uppercase mb-1 tracking-wide"
                >
                  {mainTitle}
                </h2>
                <p className="text-white/90 text-sm font-semibold">
                  {subtitle}
                </p>
              </div>
            )}

            {/* Badge de descuento */}
            <div className={`shine-effect ${isMinimized ? 'mb-3' : 'mb-6'}`}>
              <div 
                className={`
                  discount-text 
                  ${isMinimized ? 'text-6xl' : 'text-7xl sm:text-8xl'}
                  font-black text-white
                `}
              >
                {discount}
              </div>
              <div className="text-white text-lg sm:text-xl font-bold uppercase tracking-widest">
                OFF
              </div>
            </div>

            {/* Texto de oferta limitada */}
            {!isMinimized && (
              <div className="bg-black/30 backdrop-blur-md rounded-xl py-2 px-4 mb-4 inline-block">
                <p className="text-white text-xs sm:text-sm font-bold uppercase tracking-wide">
                  {limitedText}
                </p>
              </div>
            )}

            {/* Contador */}
            <div className={`flex justify-center gap-2 ${isMinimized ? 'mb-3' : 'mb-6'}`}>
              {[
                { label: 'HORAS', value: timeLeft.hours },
                { label: 'MINUTOS', value: timeLeft.minutes },
                { label: 'SEGUNDOS', value: timeLeft.seconds }
              ].map((item, index) => (
                <React.Fragment key={index}>
                  <div className="flex flex-col items-center">
                    <div 
                      className={`
                        countdown-box rounded-lg
                        ${isMinimized ? 'w-16 h-14 px-2 py-2' : 'w-20 h-16 px-3 py-2'}
                      `}
                    >
                      <div 
                        className={`
                          countdown-number text-white
                          ${isMinimized ? 'text-2xl' : 'text-3xl'}
                        `}
                      >
                        {String(item.value).padStart(2, '0')}
                      </div>
                    </div>
                    {!isMinimized && (
                      <p className="text-white text-[10px] font-bold uppercase mt-1.5 tracking-wider">
                        {item.label}
                      </p>
                    )}
                  </div>
                  {index < 2 && (
                    <div className={`text-white ${isMinimized ? 'text-2xl pt-2' : 'text-3xl pt-1'} font-bold`}>
                      :
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Botón de WhatsApp */}
            <button
              onClick={handleWhatsAppClick}
              className={`
                w-full
                ${isMinimized ? 'py-2.5 text-sm' : 'py-4 text-base sm:text-lg'}
                countdown-box-1 border-2 border-[#25D366] hover:bg-[#20BA59]
                text-white font-bold rounded-xl
                flex items-center justify-center gap-2
                whatsapp-btn
                shadow-xl
              `}
            >
              <MessageCircle size={isMinimized ? 18 : 22} />
              <span>{buttonText}</span>
            </button>

            {/* Texto adicional */}
            {!isMinimized && (
              <p className="text-white/80 text-xs mt-3">
                ¡La oferta expira pronto!
              </p>
            )}
          </div>

          {/* Decoración inferior */}
          {!isMinimized && (
            <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/40 to-transparent pointer-events-none z-0" />
          )}
        </div>
      </div>
    </>
  );
};

export default PromoPopup;
