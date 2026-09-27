import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { X, Calendar, ChevronLeft, ChevronRight, Users, Baby, MessageCircle, Plus, Minus, Check, Clock } from "lucide-react";
import { specialServices, whatsappNumber } from "../data/mock";

const CustomPlanModal = ({ tour, isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState(null);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [childrenAges, setChildrenAges] = useState([]);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedServices, setSelectedServices] = useState([]);
  const [individualMotos, setIndividualMotos] = useState(0);
  const [coupleMotos, setCoupleMotos] = useState(0);

  const totalSteps = 5;
  const totalPeople = adults + children;

  // Calcular total de motos y personas cubiertas
  const totalMotos = coupleMotos + individualMotos;
  const peopleInMotos = (coupleMotos * 2) + individualMotos;
  const remainingPeople = totalPeople - peopleInMotos;

  const canAddCoupleMotos = () => {
    // Solo puedo agregar moto de pareja si quedan 2 o más personas sin cubrir
    return remainingPeople >= 2;
  };

  const canAddIndividualMotos = () => {
    // Solo puedo agregar moto individual si queda 1 o más personas sin cubrir
    return remainingPeople >= 1;
  };

  const canRemoveCoupleMotos = () => {
    return coupleMotos > 0;
  };

  const canRemoveIndividualMotos = () => {
    return individualMotos > 0;
  };

  const hasEnoughMotos = () => {
    return peopleInMotos === totalPeople;
  };
const calculateTotalPrice = () => {
    // Precio base por moto individual (1 persona)
    const individualPrice = parseFloat(tour.price.replace(/[^0-9]/g, ''));
    // Precio por moto de pareja (2 personas)
    const couplePrice = parseFloat(tour.price2.replace(/[^0-9]/g, ''));
    
    const total = (individualMotos * individualPrice) + (coupleMotos * couplePrice);
    
    return total.toLocaleString('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    });
  };
 const MIN_AGE = 12;
const MAX_AGE = 18;
const calculateServicesTotal = () => {
  if (selectedServices.length === 0) return 0;
  
  return selectedServices.reduce((total, serviceId) => {
    const service = specialServices.find(s => s.id === serviceId);
    if (service && service.individualPrice) {
      // Extraer el número del precio y multiplicar por personas
      const pricePerPerson = parseFloat(service.individualPrice.replace(/[^0-9]/g, ''));
      return total + (pricePerPerson * totalPeople);
    }
    return total;
  }, 0);
};

const calculateGrandTotal = () => {
  const individualPrice = parseFloat(tour.price.replace(/[^0-9]/g, ''));
  const couplePrice = parseFloat(tour.price2.replace(/[^0-9]/g, ''));
  const motosTotal = (individualMotos * individualPrice) + (coupleMotos * couplePrice);
  

  const servicesTotal = calculateServicesTotal();
  
  const grandTotal = motosTotal + servicesTotal;
  
  return {
    motosTotal,
    servicesTotal,
    grandTotal: grandTotal.toLocaleString('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })
  };
};


  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    return { daysInMonth, startingDayOfWeek };
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentMonth);
  const monthNames = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];
  const dayNames = ["D", "L", "M", "X", "J", "V", "S"];

  const isDateDisabled = (day) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  const handleDateSelect = (day) => {
    if (isDateDisabled(day)) return;
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    setSelectedDate(date);
  };

  const handleChildrenChange = (newCount) => {
    setChildren(newCount);
    if (newCount > children) {
      setChildrenAges([...childrenAges, 12]);
    } else {
      setChildrenAges(childrenAges.slice(0, newCount));   
    }
  };

  const handleAgeChange = (index, age) => {
    const newAges = [...childrenAges];
    newAges[index] = parseInt(age);
    setChildrenAges(newAges);
  };

  const toggleService = (serviceId) => {
    if (selectedServices.includes(serviceId)) {
      setSelectedServices(selectedServices.filter(id => id !== serviceId));
    } else {
      setSelectedServices([...selectedServices, serviceId]);
    }
  };

  const canProceedFromStep = (step) => {
    switch(step) {
      case 1:
        return selectedDate !== null;
      case 2:
        if (children > 0 && childrenAges.length !== children) return false;
        if (childrenAges.some(age => age < 8)) return false;
        return true;
      case 3:
        return hasEnoughMotos();
      case 4:
        return true;
      case 5:
        return true;
      default:
        return false;
    }
  };

  const handleConfirmReservation = () => {
  const dateStr = selectedDate.toLocaleDateString('es-CO', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  let childrenInfo = '';
  if (children > 0) {
    childrenInfo = `\n👶 Menores: ${children} (Edades: ${childrenAges.join(', ')} años)`;
  }

  let motosInfo = `\n🏍️ Motos de pareja: ${coupleMotos}\n🏍️ Motos individuales: ${individualMotos}`;

  let servicesInfo = '';
  if (selectedServices.length > 0) {
    const serviceNames = selectedServices.map(id => {
      const service = specialServices.find(s => s.id === id);
      if (service) {
        const pricePerPerson = parseFloat(service.individualPrice.replace(/[^0-9]/g, ''));
        const totalServicePrice = pricePerPerson * totalPeople;
        return `   • ${service.name}\n     ${service.individualPrice} x ${totalPeople} personas = ${totalServicePrice.toLocaleString('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 })}`;
      }
      return '';
    }).join('\n');
    servicesInfo = `\n\n🌟 SERVICIOS ADICIONALES:\n${serviceNames}`;
  }

  const { motosTotal, servicesTotal, grandTotal } = calculateGrandTotal();
  
  let priceBreakdown = `\n\n💰 DESGLOSE DE PRECIOS:\n`;
  priceBreakdown += `   • Tour (${totalMotos} motos): ${motosTotal.toLocaleString('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 })}`;
  
  if (servicesTotal > 0) {
    priceBreakdown += `\n   • Servicios adicionales (${totalPeople} personas): ${servicesTotal.toLocaleString('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 })}`;
  }
  
  priceBreakdown += `\n\n   🔥 TOTAL: ${grandTotal}`;

  const message = encodeURIComponent(
    `🔥 ¡PLAN PERSONALIZADO - 4 AVENTURAS COCORNÁ! 🔥\n\n` +
    `🏍️ TOUR: "${tour.name}"\n\n` +
    `📅 Fecha: ${dateStr}\n` +
    `👥 Adultos: ${adults}${childrenInfo}\n` +
    `👨‍👩‍👧‍👦 Total personas: ${totalPeople}${motosInfo}${servicesInfo}${priceBreakdown}\n\n` +
    `📋 Por favor confirmar disponibilidad y precios finales.\n\n` +
    `🌐 ¡Enviado desde la web de 4AVENTURAS COCORNÁ!`
  );
  
  window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
  onClose();
};



  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const nextStep = () => {
    if (canProceedFromStep(currentStep) && currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Teko:wght@400;500;600;700&display=swap');
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        
        .animate-fade { animation: fadeIn 0.3s ease; }
        .animate-slide { animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
        
        .glass-dark {
          background: rgba(15, 15, 20, 0.75);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.06);
        }
        
        .offroad-text {
          font-family: 'Teko', sans-serif;
          letter-spacing: 0.5px;
        }
        
        .offroad-button {
          background: linear-gradient(180deg, #E52922 0%, #a3150e 100%);
          color: white;
          font-weight: 700;
          border: none;
          transition: all 0.2s ease;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .offroad-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(229, 41, 34, 0.4);
        }
        
        .offroad-button:active:not(:disabled) {
          transform: translateY(1px);
          box-shadow: inset 0 4px 8px rgba(0, 0, 0, 0.6);
        }
        
        .offroad-button:disabled {
          background: linear-gradient(180deg, #2a2a2a 0%, #1a1a1a 100%);
          cursor: not-allowed;
          opacity: 0.5;
        }
        
        .metal-border {
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(20, 20, 25, 0.6);
        }
        
        .tire-track {
          background-image: repeating-linear-gradient(
            90deg,
            transparent,
            transparent 10px,
            rgba(229, 41, 34, 0.1) 10px,
            rgba(229, 41, 34, 0.1) 12px
          );
        }
        
        .offroad-accent {
          background: linear-gradient(90deg, transparent, #E52922, transparent);
          height: 2px;
        }
        
        .carbon-texture {
          background: 
            linear-gradient(45deg, #0a0a0a 25%, transparent 25%),
            linear-gradient(-45deg, #0a0a0a 25%, transparent 25%),
            linear-gradient(45deg, transparent 75%, #0a0a0a 75%),
            linear-gradient(-45deg, transparent 75%, #0a0a0a 75%);
          background-size: 4px 4px;
          background-position: 0 0, 0 2px, 2px -2px, -2px 0px;
        }
      `}</style>
      
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-fade" onClick={onClose} />
      
      <div className="relative w-full max-w-md sm:max-w-lg md:max-w-xl glass-dark rounded-xl sm:rounded-2xl overflow-hidden animate-slide shadow-2xl max-h-[90vh] flex flex-col">
        <div className="absolute top-0 left-0 right-0 offroad-accent"></div>
        
        {/* Header */}
        <div className="relative bg-gradient-to-br from-[#0a0a0a]/95 via-[#1a1a1a]/90 to-[#0a0a0a]/95 p-4 sm:p-5 md:p-6 pb-6 sm:pb-7 md:pb-8 overflow-hidden carbon-texture">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#E52922] rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#FF4500] rounded-full blur-3xl"></div>
          </div>
          
          <button
            onClick={onClose}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 p-2 sm:p-2.5 rounded-lg bg-[#1a1a1a]/80 hover:bg-[#E52922]/20 border border-white/5 transition-all duration-300 z-50 group cursor-pointer"
            style={{ pointerEvents: 'auto' }}
          >
            <X className="h-5 w-5 sm:h-6 sm:w-6 text-white/80 group-hover:text-[#E52922] group-hover:rotate-90 transition-all duration-300 pointer-events-none" />
          </button>
          
          <div className="relative z-10 mb-4 sm:mb-5 md:mb-6">
            <div className="mb-3 sm:mb-4">
              <h3 className="text-lg sm:text-xl md:text-2xl font-black text-[#FFFFFF] mb-1 offroad-text uppercase tracking-wide">
                {tour.name}
              </h3>
              <div className="h-0.5 w-16 bg-[#E52922]"></div>
            </div>
            
            <div className="inline-flex items-center px-2 sm:px-3 py-0.5 sm:py-1 rounded-md  border border-[#FFFF]/30 mb-2 sm:mb-3">
              <span className="text-[10px] sm:text-xs text-[#FFFF] uppercase tracking-widest font-bold offroad-text">
                PASO {currentStep} DE {totalSteps}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-2xl font-bold text-white mb-1 tracking-tight offroad-text">
              {currentStep === 1 && "SELECCIONA LA FECHA"}
              {currentStep === 2 && "¿CUÁNTAS PERSONAS?"}
              {currentStep === 3 && "SELECCIÓN DE MOTOS"}
              {currentStep === 4 && "SERVICIOS EXTRAS"}
              {currentStep === 5 && "RESUMEN FINAL"}
            </h2>
            <p className="text-xs sm:text-sm text-white/100 offroad-text">
              {currentStep === 1 && "Elige el día perfecto para tu aventura"}
              {currentStep === 2 && "Define el tamaño de tu grupo"}
              {currentStep === 3 && "Organiza el transporte ideal"}
              {currentStep === 4 && "Personaliza tu experiencia"}
              {currentStep === 5 && "Confirma todos los detalles"}
            </p>
          </div>

          {/* Progress Bar */}
          <div className="relative flex gap-2">
            {[...Array(totalSteps)].map((_, i) => (
              <div key={i} className="relative flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                <div
                  className={`absolute inset-0 rounded-full transition-all duration-500 ${
                    i < currentStep 
                      ? 'bg-[#E52922] w-full' 
                      : 'w-0'
                  }`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 flex-1 overflow-y-auto">
          
          {/* Step 1: Date */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <button 
                  onClick={prevMonth} 
                  className="p-2.5 hover:bg-[#E52922]/10 border border-white/5 rounded-lg transition-all duration-300 group"
                >
                  <ChevronLeft className="h-5 w-5 text-white/60 group-hover:text-[#E52922] transition-colors" />
                </button>
                <span className="font-bold text-lg text-white offroad-text">
                  {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                </span>
                <button 
                  onClick={nextMonth} 
                  className="p-2.5 hover:bg-[#E52922]/10 border border-white/5 rounded-lg transition-all duration-300 group"
                >
                  <ChevronRight className="h-5 w-5 text-white/60 group-hover:text-[#E52922] transition-colors" />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center mb-2">
                {dayNames.map(day => (
                  <div key={day} className="text-xs font-bold text-white/40 py-2 offroad-text">{day}</div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: startingDayOfWeek }).map((_, i) => (
                  <div key={`empty-${i}`} />
                ))}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const disabled = isDateDisabled(day);
                  const isSelected = selectedDate && 
                    selectedDate.getDate() === day && 
                    selectedDate.getMonth() === currentMonth.getMonth() &&
                    selectedDate.getFullYear() === currentMonth.getFullYear();

                  return (
                    <button
                      key={day}
                      onClick={() => handleDateSelect(day)}
                      disabled={disabled}
                      className={`
                        aspect-square rounded-lg text-sm font-bold transition-all duration-300 offroad-text border
                        ${disabled 
                          ? 'text-white/20 cursor-not-allowed bg-[#1a1a1a]/30 border-white/5' 
                          : isSelected
                            ? 'bg-[#FFFF] text-gray-500 border-[#E52922] scale-110'
                            : 'hover:bg-[#FFFFF]/20 text-gray-500 border-white/5 hover:border-[#E52922]/50 hover:scale-105'
                        }
                      `}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>

              {selectedDate && (
                <div className="mt-6 p-4  rounded-lg border border-[#E52922]/30">
                  <p className="text-sm font-bold text-[#FFFF] text-center offroad-text uppercase">
                    {selectedDate.toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' })}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Step 2: People */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div className="metal-border rounded-lg p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg  border border-[#E52922]/30">
                      <Users className="h-5 w-5 text-[#FFFF]" />
                    </div>
                    <span className="font-bold text-white offroad-text">ADULTOS</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setAdults(Math.max(1, adults - 1))}
                      className="p-2.5 rounded-lg hover:bg-[#E52922]/10 border border-white/5 transition-all duration-300 group"
                    >
                      <Minus className="h-4 w-4 text-white/60 group-hover:text-[#E52922]" />
                    </button>
                    <span className="text-3xl font-bold text-[#FFF] w-10 text-center offroad-text">
                      {adults}
                    </span>
                    <button
                      onClick={() => setAdults(adults + 1)}
                      className="p-2.5 rounded-lg hover:bg-[#E52922]/10 border border-white/5 transition-all duration-300 group"
                    >
                      <Plus className="h-4 w-4 text-white/60 group-hover:text-[#E52922]" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="metal-border rounded-lg p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg  border border-[#FF4500]/30">
                      <Baby className="h-5 w-5 text-[#FFFFFF]" />
                    </div>
                    <div>
                      <span className="font-bold text-white block offroad-text">MENORES</span>
                      <span className="text-xs text-white/50 offroad-text">12 años o más</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleChildrenChange(Math.max(0, children - 1))}
                      className="p-2.5 rounded-lg hover:bg-[#E52922]/10 border border-white/5 transition-all duration-300 group"
                    >
                      <Minus className="h-4 w-4 text-white/60 group-hover:text-[#E52922]" />
                    </button>
                    <span className="text-3xl font-bold text-[#FFFFFF] w-10 text-center offroad-text">
                      {children}
                    </span>
                    <button
                      onClick={() => handleChildrenChange(children + 1)}
                      className="p-2.5 rounded-lg hover:bg-[#E52922]/10 border border-white/5 transition-all duration-300 group"
                    >
                      <Plus className="h-4 w-4 text-white/60 group-hover:text-[#E52922]" />
                    </button>
                  </div>
                </div>
              </div>

              {children > 0 && (
                <div className="space-y-3 pt-2">
                  <label className="text-sm font-bold text-white/80 flex items-center gap-2 offroad-text">
                    <span className="text-[#E52922]">▸</span>
                    EDADES DE LOS MENORES
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                   

{Array.from({ length: children }).map((_, index) => (
  <select
    key={index}
    value={childrenAges[index] ?? 12}
    onChange={(e) => handleAgeChange(index, Number(e.target.value))}
    className="w-full px-4 py-3 bg-[#1a1a1a] border border-white/10 rounded-lg text-sm font-bold text-white focus:outline-none focus:border-[#E52922] offroad-text"
  >
    {Array.from({ length: MAX_AGE - MIN_AGE + 1 }, (_, i) => MIN_AGE + i).map((age) => (
      <option key={age} value={age}>
        MENOR #{index + 1}: {age} AÑOS
      </option>
    ))}
  </select>
))}

                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 3: Motos */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <div className="p-3 sm:p-4  rounded-lg border border-[#E52922]/30">
                <p className="text-xs sm:text-sm font-bold text-[#FFFF] offroad-text uppercase">
                  TOTAL DE PERSONAS: <span className="text-xl sm:text-2xl ml-2">{totalPeople}</span>
                </p>
              </div>

              <div className="metal-border rounded-lg p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <span className="font-bold text-white block text-base sm:text-lg offroad-text">MOTOS DE PAREJA</span>
                    <span className="text-xs sm:text-sm text-white/50 flex items-center gap-1 mt-1 offroad-text">
                      <span className="inline-block w-2 h-2 rounded-full bg-[#E52922]"></span>
                      2 PERSONAS
                    </span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-4">
                    <button
                      onClick={() => canRemoveCoupleMotos() && setCoupleMotos(coupleMotos - 1)}
                      disabled={!canRemoveCoupleMotos()}
                      className="p-2 sm:p-3 rounded-lg hover:bg-[#E52922]/10 border border-white/5 transition-all duration-300 group disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <Minus className="h-4 w-4 sm:h-5 sm:w-5 text-white/60 group-hover:text-[#E52922]" />
                    </button>
                    <span className="text-3xl sm:text-4xl font-bold text-[#FFFFFF] w-10 sm:w-12 text-center offroad-text">
                      {coupleMotos}
                    </span>
                    <button
                      onClick={() => canAddCoupleMotos() && setCoupleMotos(coupleMotos + 1)}
                      disabled={!canAddCoupleMotos()}
                      className="p-2 sm:p-3 rounded-lg hover:bg-[#E52922]/10 border border-white/5 transition-all duration-300 group disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <Plus className="h-4 w-4 sm:h-5 sm:w-5 text-white/60 group-hover:text-[#E52922]" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="metal-border rounded-lg p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <span className="font-bold text-white block text-base sm:text-lg offroad-text">MOTOS INDIVIDUALES</span>
                    <span className="text-xs sm:text-sm text-white/50 flex items-center gap-1 mt-1 offroad-text">
                      <span className="inline-block w-2 h-2 rounded-full bg-[#FF4500]"></span>
                      1 PERSONA
                    </span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-4">
                    <button
                      onClick={() => canRemoveIndividualMotos() && setIndividualMotos(individualMotos - 1)}
                      disabled={!canRemoveIndividualMotos()}
                      className="p-2 sm:p-3 rounded-lg hover:bg-[#E52922]/10 border border-white/5 transition-all duration-300 group disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <Minus className="h-4 w-4 sm:h-5 sm:w-5 text-white/60 group-hover:text-[#E52922]" />
                    </button>
                    <span className="text-3xl sm:text-4xl font-bold text-[#FFFFFF] w-10 sm:w-12 text-center offroad-text">
                      {individualMotos}
                    </span>
                    <button
                      onClick={() => canAddIndividualMotos() && setIndividualMotos(individualMotos + 1)}
                      disabled={!canAddIndividualMotos()}
                      className="p-2 sm:p-3 rounded-lg hover:bg-[#E52922]/10 border border-white/5 transition-all duration-300 group disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <Plus className="h-4 w-4 sm:h-5 sm:w-5 text-white/60 group-hover:text-[#E52922]" />
                    </button>
                  </div>
                </div>
              </div>

<div className={`p-3 sm:p-4 rounded-lg border transition-all ${
                hasEnoughMotos() 
                  ? ' border-green-500/30' 
                  : remainingPeople > 0
                    ? 'border-[#FF4500]/30'
                    : 'border-[#FF4500]/30'
              }`}>
                <p className={`text-xs sm:text-sm font-bold flex items-center gap-2 offroad-text uppercase ${
                  hasEnoughMotos() ? 'text-[#FFFFFF]' : 'text-[#FFFFFF]'
                }`}>
                  <span className="text-lg sm:text-xl">{hasEnoughMotos() ? '✓' : '⚠'}</span>
                  {hasEnoughMotos() 
                    ? `¡PERFECTO! ${peopleInMotos}/${totalPeople} PERSONAS`
                    : remainingPeople > 0
                      ? `FALTAN ${remainingPeople} PERSONA(S) POR ASIGNAR`
                      : `EXCEDE POR ${Math.abs(remainingPeople)} PERSONA(S)`
                  }
                </p>
              </div>

              <div className="p-3 sm:p-4  border border-white/10 rounded-lg">
                <p className="text-xs sm:text-sm font-bold text-white/70 flex items-center gap-2 offroad-text uppercase">
                  <span className="text-lg sm:text-xl"></span>
                  TOTAL DE MOTOS: <span className="text-lg sm:text-xl ml-1 text-[#FFFF]">{totalMotos}</span>
                </p>
              </div>

              {hasEnoughMotos() && (
                <div className="p-4 sm:p-5 bg-[#FF5404]/20 border-2 border-[#E52922] rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-white/70 mb-1 offroad-text uppercase">Precio estimado</p>
                      <p className="text-2xl sm:text-3xl font-black text-white offroad-text">
                        {calculateTotalPrice()}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-white/50 offroad-text">
                        {individualMotos > 0 && (
                          <div>{individualMotos} × {tour.price}</div>
                        )}
                        {coupleMotos > 0 && (
                          <div>{coupleMotos} × {tour.price2}</div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 4: Services */}
          {currentStep === 4 && (
            <div className="space-y-4">
              <p className="text-xs sm:text-sm text-white/80 mb-3 sm:mb-4 flex items-center gap-2 offroad-text">
                <span className="text-[#E52922]">▸</span>
                OPCIONAL - MEJORA TU EXPERIENCIA
              </p>
              
              <div className="grid grid-cols-1 gap-3">
                {specialServices?.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => toggleService(service.id)}
                    className={`
                      relative overflow-hidden rounded-lg border-2 transition-all duration-300 group
                      ${selectedServices.includes(service.id)
                        ? 'border-[#E52922] bg-[#E52922]/10'
                        : 'border-[#1a1a1a] bg-transparent hover:border-[#E52922]/50 hover:bg-[#E52922]/5'
                      }
                    `}
                  >
                    {/* Imagen de fondo */}
                    <div className="absolute inset-0 opacity-25">
                      <div className="absolute inset-0 bg-gradient-to-r from-black to-black/10 to-transparent z-10"></div>
                      <img 
                        src={service.imageExtra || 'https://via.placeholder.com/400x200'} 
                        alt={service.name}
                        className="w-full h-full object-center"
                      />
                    </div>

                    {/* Contenido */}
                    <div className="relative z-20 p-4 flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="font-bold text-white mb-1 text-sm offroad-text uppercase leading-tight flex items-center gap-2">
                          {selectedServices.includes(service.id) && (
                            <span className="flex items-center justify-center w-5 h-5 bg-[#E52922] rounded-full">
                              <Check className="w-3 h-3 text-white" />
                            </span>
                          )}
                          {service.name}
                        </h4>
                        
                      </div>
                      
                      <div className="text-right">
                        
                        <div className="px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-lg bg-[#1a1a1a] border border-white/10 hover:border-[#FF5404]/50  transition-all duration-300 font-bold text-white/80 group offroad-text uppercase tracking-wide text-xs sm:text-sm">
                          {service.individualPrice}
                        </div>
                      </div>
                    </div>

                    {/* Borde animado cuando está seleccionado */}
                    {selectedServices.includes(service.id) && (
                      <div className="absolute inset-0 border-2 border-[#E52922] rounded-lg animate-pulse"></div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 5: Summary */}
          {currentStep === 5 && (
            <div className="space-y-4">
              <div className="metal-border rounded-lg p-5 space-y-3">
                <div className="flex justify-between items-center py-2">
                  <span className="text-xs sm:text-sm text-white/50 font-medium offroad-text">TOUR</span>
                  <span className="font-bold text-white offroad-text text-xs sm:text-base">{tour.name}</span>
                </div>
                <div className="h-px bg-white/5"></div>
                
                <div className="flex justify-between items-center py-2">
                  <span className="text-xs sm:text-sm text-white/50 font-medium offroad-text">FECHA</span>
                  <span className="font-bold text-white offroad-text text-xs sm:text-sm">
                    {selectedDate?.toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' }).toUpperCase()}
                  </span>
                </div>
                <div className="h-px bg-white/5"></div>
                
                <div className="flex justify-between items-center py-2">
                  <span className="text-xs sm:text-sm text-white/50 font-medium offroad-text">PERSONAS</span>
                  <span className="font-bold text-white offroad-text text-xs sm:text-base">{totalPeople}</span>
                </div>
                <div className="h-px bg-white/5"></div>
                
                <div className="flex justify-between items-center py-2">
                  <span className="text-xs sm:text-sm text-white/50 font-medium offroad-text">MOTOS PAREJA</span>
                  <span className="font-bold text-white offroad-text text-xs sm:text-base">{coupleMotos}</span>
                </div>
                <div className="h-px bg-white/5"></div>
                
                <div className="flex justify-between items-center py-2">
                  <span className="text-xs sm:text-sm text-white/50 font-medium offroad-text">MOTOS INDIVIDUAL</span>
                  <span className="font-bold text-white offroad-text text-xs sm:text-base">{individualMotos}</span>
                </div>
                
                {selectedServices.length > 0 && (
                  <>
                    <div className="h-px bg-[#E52922]/30 my-2"></div>
                    <div className="pt-2">
                      <span className="text-xs font-bold text-[#E52922] block mb-3 uppercase tracking-wider offroad-text">▸ SERVICIOS EXTRAS</span>
                      <div className="space-y-2">
                        {selectedServices.map(id => {
                          const service = specialServices?.find(s => s.id === id);
                          return service ? (
                            <div key={id} className="flex items-center gap-2 text-sm text-white/80 offroad-text">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#E52922]"></span>
                              <span className="font-medium">{service.name}</span>
                            </div>
                          ) : null;
                        })}
                      </div>
                    </div>
                  </>
                )}
              </div>

              <div className="relative overflow-hidden rounded-lg border border-[#E52922]/50">
                <div className="absolute inset-0 bg-gradient-to-r from-[#E52922] to-[#a3150e]"></div>
                <div className="absolute inset-0 tire-track opacity-20"></div>
              </div>

              <div className="p-4 sm:p-6 bg-[#FF5404]/20 rounded-lg border-2 border-[#E52922]">
  <div className="space-y-2">
    <div className="flex justify-between text-sm text-white/70 offroad-text">
      <span>TOUR ({totalMotos} motos):</span>
      <span>{calculateGrandTotal().motosTotal.toLocaleString('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 })}</span>
    </div>
    
    {calculateServicesTotal() > 0 && (
      <div className="flex justify-between text-sm text-white/70 offroad-text">
        <span>SERVICIOS EXTRAS {totalPeople} pax:</span>
        <span>{calculateServicesTotal().toLocaleString('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 })}</span>
      </div>
    )}
    
    <div className="h-px bg-white/20 my-2"></div>
    
    <div className="flex justify-between items-center">
      <span className="text-xs text-white/80 offroad-text uppercase">TOTAL ESTIMADO:</span>
      <span className="text-2xl sm:text-3xl font-black text-white offroad-text">
        {calculateGrandTotal().grandTotal}
      </span>
    </div>
  </div>
</div>

            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 md:p-6 bg-gradient-to-b from-[#1a1a1a]/95 to-[#0a0a0a]/95 border-t border-white/5">
          <div className="flex gap-2 sm:gap-3">
            {currentStep > 1 && (
              <button
                onClick={prevStep}
                className="px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-lg bg-[#1a1a1a] border border-white/10 hover:border-[#FF5404]/50  transition-all duration-300 font-bold text-white/80 group offroad-text uppercase tracking-wide text-xs sm:text-sm"
              >
                <span className="flex items-center gap-2">
                  <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4 group-hover:-translate-x-1 transition-transform" />
                  ATRÁS
                </span>
              </button>
            )}

            {currentStep < totalSteps ? (
              <button
                onClick={nextStep}
                disabled={!canProceedFromStep(currentStep)}
                className={`
                  flex-1 px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-lg font-bold transition-all duration-300 flex items-center justify-center gap-2 group offroad-text uppercase tracking-wide text-xs sm:text-sm
                  ${canProceedFromStep(currentStep)
                    ? 'bg-[#FF5404] text-white'
                    : 'bg-[#FFFFFF] text-[#FF5404] cursor-not-allowed border border-white/5'
                  }
                `}
              >
                CONTINUAR
                <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            ) : (
              <button
                onClick={handleConfirmReservation}
                className="flex-1 px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-lg bg-gradient-to-b from-[#22c55e] to-[#16a34a] text-white font-bold  transition-all duration-300 flex items-center justify-center gap-2 group hover:scale-105 offroad-text uppercase tracking-wide border border-green-400/30 text-xs sm:text-sm"
              >
                <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5 group-hover:rotate-12 transition-transform" />
                ENVIAR A WHATSAPP
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};


export default CustomPlanModal;