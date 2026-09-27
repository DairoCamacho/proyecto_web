import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import { Clock, Users, Zap, MessageCircle, Eye, Flame, ShieldAlert, Target, Sandwich } from "lucide-react";
import { tours } from "../data/mock";
import CustomPlanModal from "./CustomPlanModal";
import ModalBuggy from "./ModalBuggy";

const ToursSection = () => {
  const navigate = useNavigate();
  const [selectedTour, setSelectedTour] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBuggyModalOpen, setIsBuggyModalOpen] = useState(false);

  const handleReservation = (tour) => {
    setSelectedTour(tour);
    if (tour.name === "Nivel 4 - Rio Melcocho En Buggy") {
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
      case "Fácil": return "bg-green-600 hover:bg-green-700";
      case "Intermedio": return "bg-yellow-500 hover:bg-yellow-600";
      case "Avanzado": return "bg-[#FF4500] hover:bg-[#E52B00]";
      case "Extremo": return "bg-[#E10000] hover:bg-[#A40000]";
      default: return "bg-gray-600 hover:bg-gray-700";
    }
  };

  // Variantes optimizadas sin parpadeo
  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 80,
      scale: 0.9
    },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        delay: index * 0.1,
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    })
  };

  const titleVariants = {
    hidden: { opacity: 0, y: -60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const featureVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: (index) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: index * 0.05,
        duration: 0.4,
        ease: "easeOut"
      }
    })
  };

  return (
    <>
      <section
        id="tours"
        className="py-16 md:py-24 relative overflow-hidden"
        style={{
          backgroundImage: 'url(https://res.cloudinary.com/duc41ldh9/image/upload/v1760074181/melcocho2_lm5mrx.jpg)',
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat"
        }}
      >
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Black+Ops+One&family=Teko:wght@700&family=Barlow:wght@500;600;700&display=swap');

          @keyframes floatSlow {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
          }

          .animate-float-slow {
            animation: floatSlow 4s ease-in-out infinite;
          }

          .metallic-card {
            background: linear-gradient(145deg, #1a1a1a, #0d0d0d);
            border: 2px solid #FF4500;
            transition: all 0.3s ease;
          }
          
          .tour-card {
            background: transparent;
            border: 2px solid #071925;
            transition: all 0.3s ease;
          }
          
          .border-card:hover {
            border-color: #E10000;
            box-shadow: 0 4px 20px rgba(255, 69, 0, 0.2);
            transform: translateY(-4px);
          }

          .metallic-card:hover {
            border-color: #E10000;
            box-shadow: 0 4px 20px rgba(255, 69, 0, 0.2);
            transform: translateY(-4px);
          }

          .glass-overlay {
            background: rgba(0, 0, 0, 0.29);
            backdrop-filter: blur(8px);
          }
        `}</style>

        <div className="absolute inset-0 bg-black/50 z-0"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black z-0"></div>

        <div className="hidden md:flex absolute inset-0 justify-between items-center overflow-hidden z-0 pointer-events-none">
          <Flame className="w-20 h-20 md:w-24 md:h-24 text-[#FF4500] opacity-20 animate-float-slow ml-8 md:ml-12" />
          <Flame className="w-20 h-20 md:w-24 md:h-24 text-[#E10000] opacity-20 animate-float-slow mr-8 md:mr-12" style={{ animationDelay: "2s" }} />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          {/* Título - Sin parpadeo */}
          <motion.div
            className="text-center mb-10 md:mb-14"
            initial="hidden"
            whileInView="visible"
            viewport={{ 
              once: false,
              amount: 0.8,        // 🔥 Alto threshold
              margin: "100px 0px" // 🔥 Margen superior e inferior
            }}
            variants={titleVariants}
          >
            <motion.h1
              className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-black text-white mb-2 md:mb-3 drop-shadow-2xl leading-tight"
              style={{ fontFamily: "Black Ops One, sans-serif" }}
            >
              TOURS
            </motion.h1>
            <motion.p
              className="text-base md:text-lg lg:text-xl text-gray-300 max-w-2xl mx-auto font-semibold"
              style={{ fontFamily: "Barlow, sans-serif" }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              Lodo. Furia. Adrenalina. Vive la experiencia off-road definitiva.
            </motion.p>
          </motion.div>

          {/* Cards - SOLUCIÓN DEFINITIVA AL PARPADEO */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 lg:gap-7 max-w-5xl mx-auto">
            {tours.map((tour, index) => (
              <motion.div
                key={tour.id}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ 
                  once: false,
                  amount: 0.3,          // 🔥 Threshold bajo
                  margin: "200px 0px"   // 🔥 CLAVE: Gran margen arriba y abajo
                }}
                variants={cardVariants}
                whileHover={{ 
                  scale: 1.03,
                  transition: { duration: 0.3 }
                }}
              >
                <Card className="group tour-card overflow-hidden h-full">
                  <CardHeader className="p-0 relative">
                    <motion.div 
                      className="h-48 md:h-52 overflow-hidden relative"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.4 }}
                    >
                      <img
                        src={tour.image}
                        alt={tour.name}
                        className="w-full h-   object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>
                      <Badge
                        className={`absolute top-3 right-3 md:top-3 md:right-3 ${getDifficultyColor(
                          tour.difficulty
                        )} text-white font-black px-2.5 md:px-3 py-1 md:py-1.5 text-xs border border-white/30`}
                        style={{ fontFamily: "Teko, sans-serif", letterSpacing: '0.1em' }}
                      >
                        <Flame className="inline w-3 h-3 mr-1" />
                        {tour.difficulty.toUpperCase()}
                      </Badge>
                      <h3
                        className="absolute bottom-3 left-3 md:bottom-4 md:left-4 text-2xl md:text-2xl lg:text-3xl font-black text-white"
                        style={{ fontFamily: "Black Ops One, sans-serif", textShadow: '2px 2px 8px rgba(0,0,0,0.8)' }}
                      >
                        {tour.name}
                      </h3>
                    </motion.div>
                  </CardHeader>

                  <CardContent className="p-4 md:p-5">
                    <motion.p
                      className="text-sm md:text-sm text-gray-300 mb-4 md:mb-5 font-medium leading-relaxed"
                      style={{ fontFamily: "Barlow, sans-serif" }}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: false, margin: "100px 0px" }}
                      transition={{ delay: 0.1, duration: 0.4 }}
                    >
                      {tour.shortDescription}
                    </motion.p>
                    
                    <ul className="space-y-1.5 mb-4 md:mb-5">
                      {tour.features.map((feature, i) => (
                        <motion.li
                          key={i}
                          custom={i}
                          initial="hidden"
                          whileInView="visible"
                          viewport={{ 
                            once: false,
                            margin: "150px 0px"  // 🔥 Margen grande
                          }}
                          variants={featureVariants}
                          className="flex items-center gap-2 text-xs md:text-sm text-gray-200 bg-[#FF4500]/10 border-l-4 border-[#FF4500] p-2 hover:translate-x-1 transition-all"
                        >
                          <span className="font-medium" style={{ fontFamily: "Barlow, sans-serif" }}>
                            {typeof feature === 'string' ? feature : feature.text}
                          </span>
                        </motion.li>
                      ))}
                    </ul>

                    <motion.div 
                      className="grid grid-cols-2 gap-2 md:gap-3"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: false, margin: "100px 0px" }}
                      transition={{ delay: 0.2, duration: 0.4 }}
                    >
                      <motion.div 
                        className="p-2.5 md:p-3 text-center tour-card rounded-lg border-card glass-overlay"
                        whileHover={{ scale: 1.05, borderColor: "#FF5404" }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="text-xs text-[#FF4500] font-bold uppercase mb-0.5">
                          {tour.individual}
                        </div>
                        <div
                          className="text-2xl md:text-2xl text-white font-black"
                          style={{ fontFamily: "Teko, sans-serif" }}
                        >
                          {tour.price}
                        </div>
                      </motion.div>
                      <motion.div 
                        className="p-2.5 md:p-3 text-center tour-card rounded-lg border-card glass-overlay"
                        whileHover={{ scale: 1.05, borderColor: "#E10000" }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="text-xs text-[#E10000] font-bold uppercase mb-0.5">
                          {tour.pareja}
                        </div>
                        <div
                          className="text-2xl md:text-2xl text-white font-black"
                          style={{ fontFamily: "Teko, sans-serif" }}
                        >
                          {tour.price2}
                        </div>
                      </motion.div>
                    </motion.div>
                  </CardContent>

                  <CardFooter className="p-3 md:p-4 flex flex-col sm:flex-row gap-2 glass-overlay border-t border-[#FF4500]/20">
                    <motion.div 
                      className="w-full sm:w-1/2"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button
                        onClick={() => viewTourDetail(tour.id)}
                        className="w-full bg-transparent hover:bg-transparent hover:border-[#FF5404] hover:text-[#FF5404] text-white font-black py-3 md:py-4 text-xs md:text-sm transition-all duration-300 flex items-center justify-center gap-2 border-2 border-white/30"
                        style={{ fontFamily: "Teko, sans-serif", letterSpacing: '0.1em' }}
                      >
                        <Eye className="h-3.5 w-3.5 md:h-4 md:w-4" /> VER DETALLES
                      </Button>
                    </motion.div>
                    <motion.div 
                      className="w-full sm:w-1/2"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button
                        onClick={() => handleReservation(tour)}
                        className="w-full bg-transparent hover:bg-transparent hover:border-[#19DB07] hover:text-[#19DB07] text-white font-black py-3 md:py-4 text-xs md:text-sm transition-all duration-300 flex items-center justify-center gap-2 border-2 border-white/30"
                        style={{ fontFamily: "Teko, sans-serif", letterSpacing: '0.1em' }}
                      >
                        <MessageCircle className="h-3.5 w-3.5 md:h-4 md:w-4" /> RESERVAR
                      </Button>
                    </motion.div>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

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
