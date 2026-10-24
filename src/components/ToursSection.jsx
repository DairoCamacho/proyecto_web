import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import {
  Clock,
  Users,
  MessageCircle,
  Eye,
  Flame,
  Search,
  MapPin,
  X,
  RotateCcw,
  Sparkles,
  Compass
} from "lucide-react";
import { tours, destinations } from "../data/mock";
import { useCurrency } from "../context/CurrencyContext";
import CustomPlanModal from "./CustomPlanModal";
import ModalBuggy from "./ModalBuggy";

const categories = [
  { id: "all", label: "Todas las actividades", emoji: "⚡" },
  { id: "cuatrimoto", label: "Cuatrimotos", emoji: "🏍️" },
  { id: "city-tour", label: "City Tours & Cultura", emoji: "🎨" },
  { id: "parapente", label: "Parapente / Vuelo", emoji: "🪂" },
  { id: "kayak", label: "Ríos & Acuáticos", emoji: "🚣" },
  { id: "torrentismo", label: "Torrentismo", emoji: "🧗" }
];

// Colores representativos por destino para efectos interactivos
const DESTINATION_CONFIG = {
  medellin: {
    color: "#F4B01D", // Amarillo (rgb(244, 176, 29))
    shadow: "rgba(244, 176, 29, 0.35)",
  },
  cartagena: {
    color: "#4169E1", // Azul rey
    shadow: "rgba(65, 105, 225, 0.35)",
  },
  mexico: {
    color: "#10B981", // Verde
    shadow: "rgba(16, 185, 129, 0.35)",
  },
  espana: {
    color: "#E52922", // Rojo
    shadow: "rgba(229, 41, 34, 0.35)",
  },
};

const ToursSection = ({ selectedDestination = "all", onSelectDestination }) => {
  const navigate = useNavigate();
  const { currency, formatPrice } = useCurrency();

  const [selectedTour, setSelectedTour] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBuggyModalOpen, setIsBuggyModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const handleReservation = (tour) => {
    setSelectedTour(tour);
    if (tour.id === 5 || tour.name === "Buggy Extremo" || tour.name === "Nivel 4 - Rio Melcocho En Buggy") {
      setIsBuggyModalOpen(true);
    } else {
      setIsModalOpen(true);
    }
  };

  const viewTourDetail = (tourId) => {
    navigate(`/tour/${tourId}`);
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

  const getDestinationName = (destId) => {
    const d = destinations.find((item) => item.id === destId);
    return d ? d.name : destId;
  };

  const getDestinationFlag = (destId) => {
    switch (destId) {
      case "medellin":
      case "cartagena":
        return "🇨🇴";
      case "mexico":
        return "🇲🇽";
      case "espana":
        return "🇪🇸";
      default:
        return "🌍";
    }
  };

  // Filtrado reactivo estilo GetYourGuide
  const filteredTours = useMemo(() => {
    return tours.filter((tour) => {
      // Filtro de destino
      const matchesDest =
        !selectedDestination ||
        selectedDestination === "all" ||
        tour.destinationId === selectedDestination;

      // Filtro de categoría
      const matchesCat =
        selectedCategory === "all" ||
        tour.category === selectedCategory ||
        (selectedCategory === "kayak" && (tour.category === "kayak" || tour.category === "rafting"));

      // Filtro de búsqueda
      const q = searchQuery.trim().toLowerCase();
      const destName = getDestinationName(tour.destinationId).toLowerCase();
      const matchesSearch =
        !q ||
        tour.name.toLowerCase().includes(q) ||
        tour.shortDescription.toLowerCase().includes(q) ||
        destName.includes(q) ||
        (tour.category && tour.category.toLowerCase().includes(q));

      return matchesDest && matchesCat && matchesSearch;
    });
  }, [selectedDestination, selectedCategory, searchQuery]);

  const resetFilters = () => {
    setSelectedCategory("all");
    setSearchQuery("");
    if (onSelectDestination) onSelectDestination("all");
  };

  const renderPrice2 = (tour) => {
    if (!tour.price2) return null;
    const isNumeric =
      /[0-9]{2,}/.test(tour.price2) &&
      !tour.price2.toLowerCase().includes("puesto");
    if (isNumeric) {
      return formatPrice(tour.price2);
    }
    return tour.price2;
  };

  // Variantes optimizadas para framer-motion
  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        delay: index * 0.08,
        duration: 0.4,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    })
  };

  const titleVariants = {
    hidden: { opacity: 0, y: -40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <>
      <section
        id="tours"
        className="py-16 md:py-24 relative overflow-hidden bg-black/90"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.85), rgba(0,0,0,0.95)), url(https://res.cloudinary.com/duc41ldh9/image/upload/v1760074181/melcocho2_lm5mrx.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed"
        }}
      >
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Black+Ops+One&family=Teko:wght@700&family=Barlow:wght@500;600;700&display=swap');

          .tour-card {
            background: rgba(18, 18, 22, 0.85);
            backdrop-filter: blur(12px);
            border: 2px solid rgba(255, 255, 255, 0.08);
            transition: all 0.35s ease;
          }
          
          .tour-card:hover {
            border-color: var(--tour-color, #FF5404) !important;
            box-shadow: 0 12px 32px var(--tour-shadow, rgba(255, 84, 4, 0.25));
            transform: translateY(-6px);
          }

          .tour-card:hover .tour-title {
            color: var(--tour-color, #FF5404) !important;
          }

          .tour-card:hover .tour-dest-badge {
            border-color: var(--tour-color, #FF5404) !important;
            color: var(--tour-color, #FF5404) !important;
          }

          .tour-card:hover .tour-feature-border {
            border-left-color: var(--tour-color, #FF5404) !important;
          }

          .tour-card:hover .tour-accent-text {
            color: var(--tour-color, #FF5404) !important;
          }

          .tour-card:hover .tour-accent-icon {
            color: var(--tour-color, #FF5404) !important;
          }

          .category-chip {
            transition: all 0.25s ease;
          }

          .category-chip.active {
            background: #FF5404;
            color: #ffffff;
            border-color: #FF5404;
            box-shadow: 0 4px 14px rgba(255, 84, 4, 0.4);
          }
        `}</style>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          {/* Header */}
          <motion.div
            className="text-center mb-8 md:mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={titleVariants}
          >
            <div className="inline-flex items-center space-x-2 bg-[#FF5404]/10 border border-[#FF5404]/30 px-3.5 py-1.5 rounded-full mb-3 text-xs md:text-sm text-[#FF5404] font-bold" style={{ fontFamily: "Barlow, sans-serif" }}>
              <Compass className="w-4 h-4 text-[#FF5404]" />
              <span>CATÁLOGO DE EXPERIENCIAS INTERNACIONALES</span>
            </div>

            <h1
              className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-3 drop-shadow-2xl leading-tight"
              style={{ fontFamily: "Black Ops One, sans-serif" }}
            >
              ACTIVIDADES & <span className="text-[#FF5404]">TOURS</span>
            </h1>

            <p
              className="text-base md:text-lg text-gray-300 max-w-2xl mx-auto font-semibold"
              style={{ fontFamily: "Barlow, sans-serif" }}
            >
              Descubre experiencias extremas con guías certificados y precios claros en {currency}.
            </p>
          </motion.div>

          {/* Controls: Search Bar & City Filters (GetYourGuide style) */}
          <div className="max-w-5xl mx-auto mb-8 space-y-4">
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Busca por actividad, ciudad o experiencia (ej. Kayak, Cuatrimoto, Cartagena)..."
                className="w-full pl-12 pr-10 py-3.5 bg-black/60 border border-white/20 rounded-xl text-white placeholder-gray-400 text-sm md:text-base focus:outline-none focus:border-[#FF5404] focus:ring-2 focus:ring-[#FF5404]/30 backdrop-blur-md transition-all"
                style={{ fontFamily: "Barlow, sans-serif" }}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* City Selector Pills */}
            <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
              <span className="text-xs uppercase text-gray-400 font-bold whitespace-nowrap mr-1" style={{ fontFamily: "Barlow, sans-serif" }}>
                Destinos:
              </span>
              <button
                type="button"
                onClick={() => onSelectDestination && onSelectDestination("all")}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${
                  !selectedDestination || selectedDestination === "all"
                    ? "bg-white text-black border-white shadow"
                    : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10"
                }`}
                style={{ fontFamily: "Barlow, sans-serif" }}
              >
                🌍 Todos
              </button>
              {destinations.map((dest) => {
                const isActive = selectedDestination === dest.id;
                return (
                  <button
                    key={dest.id}
                    type="button"
                    onClick={() => onSelectDestination && onSelectDestination(dest.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all border flex items-center space-x-1.5 ${
                      isActive
                        ? "bg-[#FF5404] text-white border-[#FF5404] shadow-md shadow-[#FF5404]/30"
                        : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10 hover:text-white"
                    }`}
                    style={{ fontFamily: "Barlow, sans-serif" }}
                  >
                    <span>{getDestinationFlag(dest.id)}</span>
                    <span>{dest.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Activity Category Chips */}
            <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
              <span className="text-xs uppercase text-gray-400 font-bold whitespace-nowrap mr-1" style={{ fontFamily: "Barlow, sans-serif" }}>
                Tipo:
              </span>
              {categories.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`category-chip px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all border flex items-center space-x-1.5 ${
                      isActive
                        ? "active"
                        : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10 hover:text-white"
                    }`}
                    style={{ fontFamily: "Barlow, sans-serif" }}
                  >
                    <span>{cat.emoji}</span>
                    <span>{cat.label}</span>
                  </button>
                );
              })}

              {(selectedCategory !== "all" ||
                (selectedDestination && selectedDestination !== "all") ||
                searchQuery) && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-3 py-1.5 rounded-full text-xs font-bold text-gray-400 hover:text-[#FF5404] flex items-center space-x-1 transition-colors"
                  style={{ fontFamily: "Barlow, sans-serif" }}
                  title="Restablecer filtros"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Limpiar</span>
                </button>
              )}
            </div>

            {/* Results count banner */}
            <div className="flex items-center justify-between text-xs text-gray-400 pt-1" style={{ fontFamily: "Barlow, sans-serif" }}>
              <span>
                Mostrando <strong className="text-white">{filteredTours.length}</strong> de {tours.length} actividades disponibles
                {selectedDestination && selectedDestination !== "all" && (
                  <> en <strong className="text-[#FF5404]">{getDestinationName(selectedDestination)}</strong></>
                )}
              </span>
              <span className="font-semibold text-gray-300">
                Precios mostrados en: <strong className="text-[#FF5404]">{currency}</strong>
              </span>
            </div>
          </div>

          {/* Cards Grid */}
          {filteredTours.length === 0 ? (
            <div className="text-center py-16 bg-white/5 border border-white/10 rounded-2xl max-w-xl mx-auto p-8 backdrop-blur-md">
              <Sparkles className="w-12 h-12 text-[#FF5404] mx-auto mb-3 opacity-80" />
              <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "Black Ops One, sans-serif" }}>
                NO SE ENCONTRARON ACTIVIDADES
              </h3>
              <p className="text-sm text-gray-300 mb-6 font-medium" style={{ fontFamily: "Barlow, sans-serif" }}>
                No hay resultados para los filtros seleccionados. Intenta cambiar de ciudad, categoría o limpiar la búsqueda.
              </p>
              <Button
                onClick={resetFilters}
                className="bg-[#FF5404] hover:bg-[#E04903] text-white font-bold px-6 py-2 rounded-xl text-sm"
                style={{ fontFamily: "Barlow, sans-serif" }}
              >
                Ver todas las experiencias
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {filteredTours.map((tour, index) => {
                const theme = DESTINATION_CONFIG[tour.destinationId] || {
                  color: "#FF5404",
                  shadow: "rgba(255, 84, 4, 0.25)",
                };

                return (
                  <motion.div
                    key={tour.id}
                    custom={index}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={cardVariants}
                  >
                    <Card
                      className="tour-card overflow-hidden h-full flex flex-col justify-between rounded-2xl"
                      style={{
                        "--tour-color": theme.color,
                        "--tour-shadow": theme.shadow,
                      }}
                    >
                      <CardHeader className="p-0 relative">
                        <div className="h-52 overflow-hidden relative group">
                          <img
                            src={tour.image}
                            alt={tour.name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                          {/* Destination Badge Top-Left */}
                          <div
                            className="tour-dest-badge absolute top-3 left-3 flex items-center space-x-1 bg-black/70 backdrop-blur-md border border-white/20 px-2.5 py-1 rounded-full text-xs text-white font-bold transition-colors duration-300"
                            style={{ fontFamily: "Barlow, sans-serif" }}
                          >
                            <span>{getDestinationFlag(tour.destinationId)}</span>
                            <span>{getDestinationName(tour.destinationId)}</span>
                          </div>

                          {/* Difficulty Badge Top-Right */}
                          <Badge
                            className={`absolute top-3 right-3 ${getDifficultyColor(
                              tour.difficulty
                            )} text-white font-black px-2.5 py-1 text-xs border border-white/30`}
                            style={{ fontFamily: "Teko, sans-serif", letterSpacing: "0.08em" }}
                          >
                            <Flame className="inline w-3 h-3 mr-1" />
                            {tour.difficulty.toUpperCase()}
                          </Badge>

                          {/* Title Over Image */}
                          <h3
                            className="tour-title absolute bottom-3 left-3 right-3 text-xl sm:text-2xl font-black text-white leading-tight drop-shadow-lg transition-colors duration-300"
                            style={{ fontFamily: "Black Ops One, sans-serif" }}
                          >
                            {tour.name}
                          </h3>
                        </div>
                      </CardHeader>

                      <CardContent className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          {/* Meta info: Duration & Capacity */}
                          <div className="flex items-center justify-between text-xs text-gray-300 font-semibold mb-3 border-b border-white/10 pb-2.5" style={{ fontFamily: "Barlow, sans-serif" }}>
                            <span className="flex items-center space-x-1">
                              <Clock className="w-3.5 h-3.5 text-[#FF5404] tour-accent-icon transition-colors duration-300" />
                              <span>{tour.duration}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <Users className="w-3.5 h-3.5 text-gray-400" />
                              <span>{tour.capacidad}</span>
                            </span>
                          </div>

                          <p
                            className="text-xs sm:text-sm text-gray-300 mb-4 line-clamp-3 leading-relaxed font-medium"
                            style={{ fontFamily: "Barlow, sans-serif" }}
                          >
                            {tour.shortDescription}
                          </p>

                          {/* Key Features */}
                          <ul className="space-y-1.5 mb-4">
                            {tour.features.slice(0, 3).map((feature, i) => (
                              <li
                                key={i}
                                className="tour-feature-border flex items-center gap-2 text-xs text-gray-200 bg-white/5 border-l-2 border-[#FF5404] px-2 py-1 rounded-r transition-colors duration-300"
                                style={{ fontFamily: "Barlow, sans-serif" }}
                              >
                                <span>{typeof feature === "string" ? feature : feature.text}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Pricing block with Currency Context */}
                        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
                          <div className="p-2.5 text-center bg-black/40 rounded-xl border border-white/10">
                            <div
                              className="tour-accent-text text-[10px] text-[#FF5404] font-bold uppercase tracking-wider mb-0.5 transition-colors duration-300"
                              style={{ fontFamily: "Barlow, sans-serif" }}
                            >
                              {tour.individual || "Individual"}
                            </div>
                          <div
                            className="text-xl md:text-2xl text-white font-black leading-none"
                            style={{ fontFamily: "Teko, sans-serif" }}
                          >
                            {formatPrice(tour)}
                          </div>
                        </div>

                        <div className="p-2.5 text-center bg-black/40 rounded-xl border border-white/10">
                          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-0.5" style={{ fontFamily: "Barlow, sans-serif" }}>
                            {tour.pareja || "Pareja / Plus"}
                          </div>
                          <div
                            className="text-xl md:text-2xl text-white font-black leading-none"
                            style={{ fontFamily: "Teko, sans-serif" }}
                          >
                            {renderPrice2(tour)}
                          </div>
                        </div>
                      </div>
                    </CardContent>

                    <CardFooter className="p-4 pt-0 grid grid-cols-2 gap-2">
                      <Button
                        onClick={() => viewTourDetail(tour.id)}
                        className="w-full bg-white/5 hover:bg-white/15 text-white font-bold py-2.5 text-xs rounded-xl border border-white/20 flex items-center justify-center gap-1.5 transition-colors"
                        style={{ fontFamily: "Barlow, sans-serif" }}
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Detalles</span>
                      </Button>

                      <Button
                        onClick={() => handleReservation(tour)}
                        className="w-full bg-[#FF5404] hover:bg-[#E04903] text-white font-bold py-2.5 text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-lg shadow-[#FF5404]/30 transition-all"
                        style={{ fontFamily: "Barlow, sans-serif" }}
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>Cotizar</span>
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              );
            })}
            </div>
          )}
        </div>
      </section>

      {/* Reservation Modals */}
      {selectedTour && (
        <CustomPlanModal
          tour={selectedTour}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}
      {selectedTour && (
        <ModalBuggy
          tour={selectedTour}
          isOpen={isBuggyModalOpen}
          onClose={() => setIsBuggyModalOpen(false)}
        />
      )}
    </>
  );
};

export default ToursSection;
