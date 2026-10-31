import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import { Clock, Users, Zap, MessageCircle, Eye, Flame, CheckCircle2 } from "lucide-react";
import { specialServices, whatsappNumber } from "../data/mock";
import { useCurrency } from "../context/CurrencyContext";
import ServiceReservationModal from "./ServiceReservationModal";

const ServiceSection = () => {
  const navigate = useNavigate();
  const { currency, formatPrice } = useCurrency();
  const [selectedService, setSelectedService] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleReservation = (service) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const viewServiceDetail = (serviceId) => {
    navigate(`/servicio/${serviceId}`);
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

  const getGridContainerClass = () => {
    if (specialServices.length === 1) {
      return "grid grid-cols-1 max-w-md sm:max-w-lg md:max-w-xl mx-auto gap-8";
    }
    if (specialServices.length === 2) {
      return "grid grid-cols-1 md:grid-cols-2 max-w-5xl lg:max-w-6xl mx-auto gap-6 lg:gap-8";
    }
    return "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto gap-6 lg:gap-8";
  };

  const getBannerContainerClass = () => {
    if (specialServices.length === 1) {
      return "mt-10 md:mt-12 max-w-md sm:max-w-lg md:max-w-xl mx-auto";
    }
    if (specialServices.length === 2) {
      return "mt-12 md:mt-16 max-w-4xl lg:max-w-5xl mx-auto";
    }
    return "mt-12 md:mt-16 max-w-5xl lg:max-w-6xl mx-auto";
  };

  // Variantes de animación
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
        id="services"
        className="py-16 md:py-24 relative overflow-hidden"
        style={{
          backgroundImage: 'url(https://res.cloudinary.com/duc41ldh9/image/upload/v1768877099/DCIM_100GOPRO_GOPR0390.JPG_f9nmvv.jpg)',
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

          .service-card {
            background: rgba(7, 25, 37, 0.85);
            backdrop-filter: blur(14px);
            -webkit-backdrop-filter: blur(14px);
            border: 2px solid rgba(255, 84, 4, 0.35);
            border-radius: 1.25rem;
            transition: all 0.3s ease;
          }

          .service-card:hover {
            border-color: #FF5404;
            box-shadow: 0 12px 35px rgba(255, 84, 4, 0.25);
            transform: translateY(-4px);
          }

          .glass-overlay {
            background: rgba(0, 0, 0, 0.54);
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
          {/* Título con animación */}
          <motion.div
            className="text-center mb-10 md:mb-14"
            initial="hidden"
            whileInView="visible"
            viewport={{ 
              once: false,
              amount: 0.8,
              margin: "100px 0px"
            }}
            variants={titleVariants}
          >
            <motion.h1
              className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-black text-white mb-2 md:mb-3 drop-shadow-2xl leading-tight"
              style={{ fontFamily: "Black Ops One, sans-serif" }}
            >
              COMBOS
            </motion.h1>
            <motion.p
              className="text-base md:text-lg lg:text-xl text-gray-300 max-w-2xl mx-auto font-semibold"
              style={{ fontFamily: "Barlow, sans-serif" }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              Vive la experiencia completa con nuestros combos de aventuras extremas, diseñados para los más audaces.
            </motion.p>
          </motion.div>

          {/* Cards Grid de Combos */}
          <div className={getGridContainerClass()}>
            {specialServices.map((service, index) => (
              <motion.div
                key={service.id}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ 
                  once: false,
                  amount: 0.3,
                  margin: "200px 0px"
                }}
                variants={cardVariants}
                whileHover={{ 
                  scale: 1.02,
                  transition: { duration: 0.3 }
                }}
                className="h-full"
              >
                <Card className="group service-card overflow-hidden h-full flex flex-col justify-between">
                  <CardHeader className="p-0 relative">
                    <motion.div 
                      className="h-56 sm:h-64 md:h-72 overflow-hidden relative"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.4 }}
                    >
                      <img
                        src={service.image}
                        alt={service.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                      <Badge
                        className={`absolute top-3 right-3 md:top-3 md:right-3 ${getDifficultyColor(
                          service.difficulty
                        )} text-white font-black px-2.5 md:px-3 py-1 md:py-1.5 text-xs border border-white/30`}
                        style={{ fontFamily: "Teko, sans-serif", letterSpacing: '0.1em' }}
                      >
                        <Flame className="inline w-3 h-3 mr-1" />
                        {service.difficulty.toUpperCase()}
                      </Badge>
                      <h3
                        className="absolute bottom-3 left-3 md:bottom-4 md:left-4 text-2xl md:text-3xl font-black text-white"
                        style={{ fontFamily: "Black Ops One, sans-serif", textShadow: '2px 2px 8px rgba(0,0,0,0.8)' }}
                      >
                        {service.name.toLowerCase().includes("cuatrimoto") ? service.name : `${service.name} + Cuatrimotos`}
                      </h3>
                    </motion.div>
                  </CardHeader>

                  <CardContent className="p-5 md:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <motion.p
                        className="text-sm md:text-base text-gray-300 mb-4 md:mb-5 font-medium leading-relaxed"
                        style={{ fontFamily: "Barlow, sans-serif" }}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: false, margin: "100px 0px" }}
                        transition={{ delay: 0.1, duration: 0.4 }}
                      >
                        {service.shortDescription}
                      </motion.p>
                      
                      <ul className="space-y-2.5 mb-5 md:mb-6">
                        {service.features.map((feature, i) => (
                          <motion.li
                            key={i}
                            custom={i}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ 
                              once: false,
                              margin: "150px 0px"
                            }}
                            variants={featureVariants}
                            className="flex items-center gap-2.5 text-xs md:text-sm text-gray-200 bg-[#071925]/50 border-l-4 border-[#FF5404] p-2.5 rounded-r hover:translate-x-1 transition-all"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#FF5404] shrink-0" />
                            <span className="font-medium" style={{ fontFamily: "Barlow, sans-serif" }}>
                              {typeof feature === 'string' ? feature : feature.text}
                            </span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    <motion.div 
                      className="grid grid-cols-2 gap-3 md:gap-4 mt-auto pt-2"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: false, margin: "100px 0px" }}
                      transition={{ delay: 0.2, duration: 0.4 }}
                    >
                      <motion.div 
                        className="p-3 md:p-4 text-center bg-[#071925]/70 border border-[#FF5404]/30 rounded-xl"
                        transition={{ duration: 0.2 }}
                      >
                        <div className="text-xs text-gray-300 font-bold uppercase mb-1">
                          {service.individual || "Individual"}
                        </div>
                        <div
                          className="text-2xl md:text-3xl text-white font-black"
                          style={{ fontFamily: "Teko, sans-serif" }}
                        >
                          {formatPrice(service.price)}
                        </div>
                      </motion.div>
                      <motion.div 
                        className="p-3 md:p-4 text-center bg-[#071925]/70 border border-[#FF5404]/30 rounded-xl"
                        transition={{ duration: 0.2 }}
                      >
                        <div className="text-xs text-gray-300 font-bold uppercase mb-1">
                          {service.pareja || "En Pareja / Doble"}
                        </div>
                        <div
                          className="text-xl md:text-2xl text-[#FF5404] font-black"
                          style={{ fontFamily: "Teko, sans-serif" }}
                        >
                          {service.price2 && /[0-9]{2,}/.test(service.price2) ? formatPrice(service.price2) : service.price2}
                        </div>
                      </motion.div>
                    </motion.div>
                  </CardContent>

                  <CardFooter className="p-4 md:p-6 flex flex-col items-center justify-center gap-3 glass-overlay border-t border-[#FF5404]/30">
                    <motion.div 
                      className="w-full max-w-md mx-auto"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <Button
                        onClick={() => handleReservation(service)}
                        className="w-full bg-gradient-to-r from-[#FF5404] via-[#FF3B00] to-[#E52922] hover:from-[#FF6B26] hover:to-[#FF1E14] text-white font-black py-4 md:py-5 text-xl md:text-2xl rounded-xl shadow-[0_0_25px_rgba(255,84,4,0.6)] hover:shadow-[0_0_35px_rgba(255,84,4,0.9)] transition-all duration-300 flex items-center justify-center gap-3 border-2 border-white/40 tracking-wider uppercase"
                        style={{ fontFamily: "Teko, sans-serif", letterSpacing: "0.12em" }}
                      >
                        <MessageCircle className="h-6 w-6 animate-pulse" />
                        <span>RESERVAR COMBO AHORA</span>
                      </Button>
                    </motion.div>

                    <button
                      type="button"
                      onClick={() => viewServiceDetail(service.id)}
                      className="inline-flex items-center gap-1.5 text-xs md:text-sm text-gray-300 hover:text-white font-semibold transition-colors duration-200 py-1 px-3 rounded-lg hover:bg-white/10"
                      style={{ fontFamily: "Barlow, sans-serif" }}
                    >
                      <Eye className="h-3.5 w-3.5 text-[#FF5404]" />
                      <span>Ver itinerario y detalles completos</span>
                    </button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Card de Combo Especial Personalizado */}
          <motion.div
            custom={specialServices.length}
            initial="hidden"
            whileInView="visible"
            viewport={{ 
              once: false,
              amount: 0.3,
              margin: "100px 0px"
            }}
            variants={cardVariants}
            className={getBannerContainerClass()}
          >
            <Card className="group service-card overflow-hidden">
              <CardContent className="p-6 md:p-8 text-center">
                <div className="max-w-3xl mx-auto">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Zap className="w-12 h-12 md:w-16 md:h-16 text-[#daa30fff] mx-auto mb-4 md:mb-5" />
                  </motion.div>
                  
                  <motion.h3
                    className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-3 md:mb-4"
                    style={{ fontFamily: "Black Ops One, sans-serif" }}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: false }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                  >
                    ¿QUIERES ARMAR TU COMBO ESPECIAL?
                  </motion.h3>
                  
                  <motion.p
                    className="text-base md:text-lg text-gray-300 mb-5 md:mb-6 font-semibold"
                    style={{ fontFamily: "Barlow, sans-serif" }}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: false }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                  >
                    Personaliza tu experiencia y combina las actividades que más te gusten. ¡Escríbenos y creamos el plan perfecto para ti!
                  </motion.p>
                  
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      onClick={() => {
                        const cleanNumber = String(whatsappNumber).replace(/\D/g, "");
                        window.open(`https://wa.me/${cleanNumber}?text=¡Hola!👋%20%20Quiero%20armar%20mi%20combo%20especial%20de%20aventura%20extrema.%20¿Me%20pueden%20ayudar?`, '_blank');
                      }}
                      className="bg-[#25D366] hover:bg-[#1fb855] text-white font-black py-4 md:py-5 px-6 md:px-10 text-base md:text-lg transition-all duration-300 flex items-center justify-center gap-2 md:gap-3 border-2 border-white/30 mx-auto"
                      style={{ fontFamily: "Teko, sans-serif", letterSpacing: '0.1em' }}
                    >
                      <MessageCircle className="h-5 w-5 md:h-6 md:w-6" /> 
                      ESCRÍBENOS POR WHATSAPP
                    </Button>
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <ServiceReservationModal
        service={selectedService}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedService(null);
        }}
      />
    </>
  );
};

export default ServiceSection;
