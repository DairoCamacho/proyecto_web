import React from "react";
import { motion } from "framer-motion";
import { MapPin, Compass, ArrowRight, Check, Sparkles } from "lucide-react";
import { destinations } from "../data/mock";

// Colores representativos por destino
const DESTINATION_CONFIG = {
  medellin: {
    color: "#F4B01D", // Amarillo (rgb(244, 176, 29))
    shadow: "rgba(244, 176, 29, 0.35)",
    ring: "rgba(244, 176, 29, 0.3)",
  },
  cartagena: {
    color: "#4169E1", // Azul rey
    shadow: "rgba(65, 105, 225, 0.35)",
    ring: "rgba(65, 105, 225, 0.3)",
  },
  mexico: {
    color: "#10B981", // Verde
    shadow: "rgba(16, 185, 129, 0.35)",
    ring: "rgba(16, 185, 129, 0.3)",
  },
  espana: {
    color: "#E52922", // Rojo
    shadow: "rgba(229, 41, 34, 0.35)",
    ring: "rgba(229, 41, 34, 0.3)",
  },
};

const DestinationsSection = ({ selectedDestination, onSelectDestination }) => {
  const handleSelect = (destinationId) => {
    if (onSelectDestination) {
      if (selectedDestination === destinationId) {
        onSelectDestination("all");
      } else {
        onSelectDestination(destinationId);
        // Scroll suave hacia el catálogo de actividades
        setTimeout(() => {
          const toursEl = document.getElementById("tours");
          if (toursEl) {
            toursEl.scrollIntoView({ behavior: "smooth" });
          }
        }, 150);
      }
    }
  };

  return (
    <section id="destinos" className="py-16 md:py-24 bg-gradient-to-b from-black via-[#0d0f12] to-black relative overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Black+Ops+One&family=Teko:wght@700&family=Barlow:wght@500;600;700&display=swap');

        .destination-card {
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .destination-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 16px 32px var(--dest-shadow, rgba(255, 84, 4, 0.25));
          border-color: var(--dest-color) !important;
        }
        .destination-card:hover .dest-title {
          color: var(--dest-color) !important;
        }
        .destination-card:hover .dest-action {
          color: var(--dest-color) !important;
        }
        .destination-card:hover .dest-pin {
          color: var(--dest-color) !important;
        }
      `}</style>

      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#FF5404]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14">
          <div className="inline-flex items-center space-x-2 bg-[#FF5404]/10 border border-[#FF5404]/30 px-3.5 py-1.5 rounded-full mb-3 text-xs md:text-sm text-[#FF5404] font-bold" style={{ fontFamily: "Barlow, sans-serif" }}>
            <Compass className="w-4 h-4 animate-spin-slow" />
            <span>EXPANSIÓN INTERNACIONAL</span>
          </div>

          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-3 leading-tight tracking-wide"
            style={{ fontFamily: "Black Ops One, sans-serif" }}
          >
            LOS MEJORES <span className="text-[#FF5404]">DESTINOS</span>
          </h2>

          <p
            className="text-gray-300 text-sm sm:text-base md:text-lg font-medium"
            style={{ fontFamily: "Barlow, sans-serif" }}
          >
            Explora actividades extremas de clase mundial: Cuatrimotos, Parapente y Kayak en los rincones más impresionantes del planeta.
          </p>

          {/* Quick Filter: All Destinations button */}
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => onSelectDestination && onSelectDestination("all")}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold uppercase transition-all flex items-center space-x-2 border ${
                !selectedDestination || selectedDestination === "all"
                  ? "bg-[#FF5404] text-white border-[#FF5404] shadow-lg shadow-[#FF5404]/30"
                  : "bg-white/5 text-gray-300 border-white/20 hover:bg-white/10 hover:text-white"
              }`}
              style={{ fontFamily: "Barlow, sans-serif" }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ver todos los destinos ({destinations.length})</span>
            </button>
          </div>
        </div>

        {/* Destination Cards Grid (GetYourGuide style) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {destinations.map((dest, idx) => {
            const isSelected = selectedDestination === dest.id;
            const theme = DESTINATION_CONFIG[dest.id] || {
              color: "#FF5404",
              shadow: "rgba(255, 84, 4, 0.35)",
              ring: "rgba(255, 84, 4, 0.3)",
            };

            return (
              <motion.div
                key={dest.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                onClick={() => handleSelect(dest.id)}
                style={{
                  "--dest-color": theme.color,
                  "--dest-shadow": theme.shadow,
                  borderColor: isSelected ? theme.color : undefined,
                  boxShadow: isSelected
                    ? `0 0 0 4px ${theme.ring}, 0 20px 35px ${theme.shadow}`
                    : undefined,
                }}
                className={`destination-card group relative h-80 sm:h-96 rounded-2xl overflow-hidden cursor-pointer border-2 transition-all ${
                  isSelected
                    ? "scale-[1.02]"
                    : "border-white/10"
                }`}
              >
                {/* Background image */}
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Gradient overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />

                {/* Country badge */}
                <div className="absolute top-4 left-4 z-10 flex items-center space-x-1.5 bg-black/60 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full text-xs text-white font-semibold" style={{ fontFamily: "Barlow, sans-serif" }}>
                  <MapPin
                    className="w-3.5 h-3.5 dest-pin transition-colors duration-300"
                    style={{ color: isSelected ? theme.color : "#FF5404" }}
                  />
                  <span>{dest.country}</span>
                </div>

                {/* Active check indicator */}
                {isSelected && (
                  <div
                    className="absolute top-4 right-4 z-10 text-white p-1.5 rounded-full shadow-lg"
                    style={{ backgroundColor: theme.color }}
                  >
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                )}

                {/* Card Content at Bottom */}
                <div className="absolute bottom-0 inset-x-0 p-5 z-10 text-white">
                  <h3
                    className="dest-title text-2xl sm:text-3xl font-black mb-1 transition-colors duration-300"
                    style={{
                      fontFamily: "Black Ops One, sans-serif",
                      color: isSelected ? theme.color : undefined,
                    }}
                  >
                    {dest.name}
                  </h3>

                  <p
                    className="text-xs sm:text-sm text-gray-300 line-clamp-2 mb-3 leading-relaxed"
                    style={{ fontFamily: "Barlow, sans-serif" }}
                  >
                    {dest.description}
                  </p>

                  {/* Activity tags */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {dest.featuredActivities?.map((act, i) => (
                      <span
                        key={i}
                        className="text-[10px] sm:text-xs uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-white/15 backdrop-blur-sm border border-white/20 text-gray-200"
                        style={{ fontFamily: "Barlow, sans-serif" }}
                      >
                        {act}
                      </span>
                    ))}
                  </div>

                  {/* Explore button text */}
                  <div
                    className="dest-action flex items-center text-xs font-bold text-[#FF5404] space-x-1 group-hover:translate-x-1 transition-all duration-300"
                    style={{
                      fontFamily: "Barlow, sans-serif",
                      color: isSelected ? theme.color : undefined,
                    }}
                  >
                    <span>{isSelected ? "Destino seleccionado" : "Explorar experiencias"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default DestinationsSection;
