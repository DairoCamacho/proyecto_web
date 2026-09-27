import React, { useState } from 'react';
import { MapPin, Navigation, Clock, Car, ExternalLink } from 'lucide-react';
import { businessInfo } from '../data/mock';

const LocationSection = () => {
  const [mapLoaded, setMapLoaded] = useState(false);

  // URL para MOSTRAR el mapa en iframe (la que ya tienes)
  const embedMapUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3135.7622694589218!2d-75.18836815899967!3d6.0646814242513924!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e46a57499755f49%3A0xf1da13c2d290680a!2sHighper%20Rutas!5e1!3m2!1ses!2sco!4v1763051414281!5m2!1ses!2sco`;
  
  // URLs para NAVEGACIÓN directa (botones)
  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=6.0646814,-75.187766&destination_place_id=ChIJSV-VlXSla44KgICQLeE81_E`;
  const wazeUrl = `https://www.waze.com/ul?ll=6.064894,-75.187766&navigate=yes&zoom=16`;
  const directions = [
    {
      from: "Medellín",
      time: "2 horas",
      distance: "95 km",
      route: "Por la autopista Medellín - Bogotá, salida a Cocorná"
    },
    {
      from: "Rionegro",
      time: "1.5 horas",
      distance: "60 km",
      route: "Vía al Santuario - Cocorná"
    },
    {
      from: "Guatapé",
      time: "1 hora",
      distance: "45 km",
      route: "Vía San Rafael - Cocorná"
    }
  ];

  return (
    <section id="ubicacion" className="py-16 md:py-20 bg-gradient-to-b from-black via-[#0a0a0a] to-black relative overflow-hidden">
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

        .animate-float { animation: float 5s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse 3s ease-in-out infinite; }
        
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

        .feature-card {
          background: linear-gradient(145deg, #1a1a1a, #0d0d0d);
          border: 2px solid #071925;
          transition: all 0.3s ease;
          position: relative;
        }

        .feature-card:hover {
          border-color: #E10000;
          transform: translateX(4px);
        }

        .map-container {
          position: relative;
          width: 100%;
          height: 350px;
          border-radius: 1rem;
          overflow: hidden;
        }

        .map-container iframe {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          border: 0;
        }
      `}</style>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#FF5404]/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-40 right-10 w-40 h-40 bg-[#E10000]/10 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-10 md:mb-12">
          <div className="flex items-center justify-center gap-3 md:gap-4 mb-4 md:mb-5">
            
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-black text-white"
              style={{ 
                letterSpacing: "0.15em", 
                fontFamily: 'Black Ops One, sans-serif'
              }}
            >
              ¿DÓNDE <span className="text-[#FF5404]">ESTAMOS?</span>
            </h2>
          </div>
          <p className="text-sm md:text-base lg:text-lg text-gray-300 max-w-3xl mx-auto font-semibold" style={{ fontFamily: 'Barlow, sans-serif' }}>
    
          </p>
        </div>

        <div className="max-w-5xl mx-auto space-y-8 md:space-y-10">
          
          {/* Mapa Interactivo - Corregido */}
          <div className="metallic-card rounded-xl md:rounded-2xl overflow-hidden">
            <div className="map-container">
              {!mapLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-black z-10">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-[#FF5404] mx-auto mb-4 animate-pulse-slow" />
                    <p className="text-white font-bold" style={{ fontFamily: 'Teko, sans-serif' }}>
                      CARGANDO MAPA...
                    </p>
                  </div>
                </div>
              )}
              <iframe
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3135.7622694589218!2d-75.18836815899967!3d6.0646814242513924!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e46a57499755f49%3A0xf1da13c2d290680a!2sHighper%20Rutas!5e1!3m2!1ses!2sco!4v1763051414281!5m2!1ses!2sco`}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                onLoad={() => setMapLoaded(true)}
                title="Mapa de ubicación 4 Aventuras Cocorná"
              />
            </div>
          </div>

          {/* Información de ubicación y horario */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div className="feature-card p-4 md:p-5 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-[#FF5404]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-5 w-5 md:h-6 md:w-6 text-[#FF5404]" />
                </div>
                <div className="flex-1">
                  <p className="text-gray-400 text-xs mb-1 font-bold" style={{ fontFamily: 'Teko, sans-serif' }}>DIRECCIÓN</p>
                  <p className="text-white font-bold text-sm md:text-base" style={{ fontFamily: 'Barlow, sans-serif' }}>
                    {businessInfo.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="feature-card p-4 md:p-5 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-[#E10000]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="h-5 w-5 md:h-6 md:w-6 text-[#E10000]" />
                </div>
                <div className="flex-1">
                  <p className="text-gray-400 text-xs mb-1 font-bold" style={{ fontFamily: 'Teko, sans-serif' }}>HORARIO</p>
                  <p className="text-white font-bold text-sm md:text-base" style={{ fontFamily: 'Barlow, sans-serif' }}>
                    Lunes a Domingo<br />10:00 AM - 4:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Cómo llegar */}
          <div className="metallic-card rounded-xl md:rounded-2xl p-6 md:p-8">
            <h3 
              className="text-xl md:text-2xl font-black text-white mb-5 md:mb-6 flex items-center gap-3"
              style={{ fontFamily: 'Black Ops One, sans-serif', letterSpacing: '0.05em' }}
            >
              <div className="w-8 h-8 md:w-9 md:h-9 bg-[#FF5404] rounded-lg flex items-center justify-center flex-shrink-0">
                <Navigation className="w-4 h-4 md:w-5 md:h-5 text-white" />
              </div>
              ¿CÓMO LLEGAR?
            </h3>

            <div className="space-y-3 mb-6">
              {directions.map((direction, index) => (
                <div key={index} className="feature-card p-3 md:p-4 rounded-lg">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-[#E10000]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Car className="h-5 w-5 text-[#E10000]" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-white font-black text-sm md:text-base" style={{ fontFamily: 'Teko, sans-serif' }}>
                          DESDE {direction.from.toUpperCase()}
                        </p>
                        <span className="text-[#FF5404] text-xs font-bold" style={{ fontFamily: 'Teko, sans-serif' }}>
                          {direction.time}
                        </span>
                      </div>
                      <p className="text-gray-400 text-xs mb-1" style={{ fontFamily: 'Barlow, sans-serif' }}>
                        {direction.distance}
                      </p>
                      <p className="text-gray-300 text-xs" style={{ fontFamily: 'Barlow, sans-serif' }}>
                        {direction.route}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Botones de navegación */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-overlay border-2 border-[#071925] hover:border-[#FF5404] text-white py-3 px-4 rounded-xl font-black text-xs md:text-sm transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                style={{ fontFamily: 'Teko, sans-serif', letterSpacing: '0.05em' }}
              >
                <ExternalLink className="w-4 h-4" />
                GOOGLE MAPS
              </a>
              <a
                href={wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-overlay border-2 border-[#071925] hover:border-[#E10000] text-white py-3 px-4 rounded-xl font-black text-xs md:text-sm transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                style={{ fontFamily: 'Teko, sans-serif', letterSpacing: '0.05em' }}
              >
                <Navigation className="w-4 h-4" />
                WAZE
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
