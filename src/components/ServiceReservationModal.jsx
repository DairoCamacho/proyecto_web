import React, { useEffect, useMemo, useState } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Users,
  Baby,
  MessageCircle,
  Plus,
  Minus,
  Check,
} from "lucide-react";
import { whatsappNumber, specialServices, tours, destinations } from "../data/mock";
import { useCurrency } from "../context/CurrencyContext";

const ServiceReservationModal = ({ service, isOpen, onClose }) => {
  const { currency, formatPrice, parseCOP } = useCurrency();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState(null);

  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [childrenAges, setChildrenAges] = useState([]);

  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Extras
  const [selectedServices, setSelectedServices] = useState([]);
const resetModal = () => {
  setCurrentStep(1);
  setSelectedDate(null);
  setAdults(1);
  setChildren(0);
  setChildrenAges([]);
  setCurrentMonth(new Date());

  setSelectedServices([]);
  setSelectedTourId(null);
  setSingleMotos(0);
  setDoubleMotos(0);
};

// Se reinicia SOLO si cambias de card/servicio
useEffect(() => {
  if (!service) return;
  resetModal();
}, [service?.id]);

  // Ruta + motos
  const [selectedTourId, setSelectedTourId] = useState(null);
  const [singleMotos, setSingleMotos] = useState(0); // 1 pax
  const [doubleMotos, setDoubleMotos] = useState(0); // 2 pax

  // ahora son 5 pasos
  const totalSteps = 5;
  const totalPeople = adults + children;
  const MIN_AGE = 12;
const MAX_AGE = 18;

  const monthNames = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];
  const dayNames = ["D", "L", "M", "X", "J", "V", "S"];

  // =========================
  // TOURS PERMITIDOS (Paso 4)
  // =========================
  // En el mock de service: toursPermitidos: [1,3,5,6]
  const allowedTourIds = useMemo(() => {
    const ids = service?.toursPermitidos || [];
    return Array.isArray(ids) ? ids : [];
  }, [service]);

  const allowedTourSet = useMemo(() => new Set(allowedTourIds), [allowedTourIds]);

  // Si no hay restricción => mostrar todas
  const availableTours = useMemo(() => {
    if (!allowedTourIds.length) return tours || [];
    const set = new Set(allowedTourIds);
    return (tours || []).filter((t) => set.has(t.id));
  }, [allowedTourIds]);

  // Selected tour ahora sale de availableTours (no de todos)
  const selectedTour = useMemo(() => {
    return (availableTours || []).find((t) => t.id === selectedTourId) || null;
  }, [selectedTourId, availableTours]);

  // Si cambia el service y el tour seleccionado ya no es permitido, límpialo
  useEffect(() => {
    if (selectedTourId == null) return;
    if (allowedTourIds.length > 0 && !allowedTourSet.has(selectedTourId)) {
      setSelectedTourId(null);
      setSingleMotos(0);
      setDoubleMotos(0);
    }
  }, [allowedTourSet, allowedTourIds.length, selectedTourId]);

  // Si solo hay un tour disponible (ej. Plan Día de Sol con Cuatrimoto Básico), autoselecciónalo
  useEffect(() => {
    if (availableTours.length === 1 && selectedTourId !== availableTours[0].id) {
      setSelectedTourId(availableTours[0].id);
    }
  }, [availableTours, selectedTourId]);

  // ============================
  // EXTRAS PERMITIDOS (Paso 3)
  // ============================
  // En el mock de service: servicePermitidos: [1,2,3]
  const allowedExtraIds = useMemo(() => {
    const ids = service?.servicePermitidos || [];
    return Array.isArray(ids) ? ids : [];
  }, [service]);

  // Si no hay restricción => mostrar todos
  const availableExtras = useMemo(() => {
    if (!allowedExtraIds.length) return specialServices || [];
    const set = new Set(allowedExtraIds);
    return (specialServices || []).filter((s) => set.has(s.id));
  }, [allowedExtraIds]);

  const seatsUsed = singleMotos + doubleMotos * 2;
  const remainingSeats = Math.max(0, totalPeople - seatsUsed);

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    return { daysInMonth: lastDay.getDate(), startingDayOfWeek: firstDay.getDay() };
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentMonth);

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
    newAges[index] = parseInt(age, 10);
    setChildrenAges(newAges);
  };

  const toggleService = (serviceId) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId) ? prev.filter((id) => id !== serviceId) : [...prev, serviceId]
    );
  };

  const calculateExtrasTotal = () => {
    if (!selectedServices.length) return 0;
    return selectedServices.reduce((total, serviceId) => {
      const extra = specialServices?.find((s) => s.id === serviceId);
      if (!extra?.individualPrice) return total;
      const pricePerPerson = parseCOP(extra.individualPrice);
      return total + pricePerPerson * totalPeople;
    }, 0);
  };

  const calculateBaseTotal = () => {
    const base = parseCOP(service?.price || "0");
    return base * totalPeople;
  };

  const calculateTourTotal = () => {
    if (!selectedTour) return 0;
    const p1 = parseCOP(selectedTour.price); // 1 pax / 1 moto
    const p2 = parseCOP(selectedTour.price2); // 2 pax / 1 moto
    return singleMotos * p1 + doubleMotos * p2;
  };

  const calculateGrandTotal = () => {
    return calculateBaseTotal() + calculateExtrasTotal() + calculateTourTotal();
  };

  const canProceedFromStep = (step) => {
    switch (step) {
      case 1:
        return selectedDate !== null;
      case 2:
        if (children > 0 && childrenAges.length !== children) return false;
        if (childrenAges.some((age) => age < 12)) return false;
        return true;
      case 3:
        return true; // extras opcionales
      case 4:
        if (!selectedTour) return false;
        return seatsUsed === totalPeople; // debe completar cupos
      case 5:
        return true;
      default:
        return false;
    }
  };

  // Si cambia el total de personas y la config queda pasada, recorta
  useEffect(() => {
    if (totalPeople <= 0) {
      setSingleMotos(0);
      setDoubleMotos(0);
      return;
    }
    if (seatsUsed <= totalPeople) return;

    let s = singleMotos;
    let d = doubleMotos;
    let used = s + d * 2;

    while (used > totalPeople && s > 0) {
      s -= 1;
      used = s + d * 2;
    }
    while (used > totalPeople && d > 0) {
      d -= 1;
      used = s + d * 2;
    }

    setSingleMotos(s);
    setDoubleMotos(d);
  }, [totalPeople]); // (se mantiene tu lógica)

  // Validar que el tour sea permitido (si hay restricción)
  const handleSelectTour = (tourId) => {
    if (allowedTourIds.length > 0 && !allowedTourSet.has(tourId)) return;

    setSelectedTourId(tourId);

    // Manual: al elegir ruta, arrancar en 0 motos para que el usuario configure
    setSingleMotos(0);
    setDoubleMotos(0);
  };

  const nextStep = () => {
    if (canProceedFromStep(currentStep) && currentStep < totalSteps) {
      setCurrentStep((s) => s + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep((s) => s - 1);
  };

  const extrasName2Text = (selectedServices || [])
    .map((id) => specialServices?.find((s) => s.id === id)?.name2)
    .filter(Boolean)
    .join(" + ");

  const tourNameText = selectedTour?.name || "";
  const comboName = `${service?.name || ""}${extrasName2Text ? ` + ${extrasName2Text}` : ""}${
    tourNameText ? ` + RUTA: ${tourNameText}` : ""
  }`;

  const handleConfirmReservation = () => {
    if (!selectedDate) return;

    const dateStr = selectedDate.toLocaleDateString("es-CO", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    let childrenInfo = "";
    if (children > 0) {
      childrenInfo = `\n👶 Menores: ${children} (Edades: ${childrenAges.join(", ")} años)`;
    }

    const selectedExtras = (selectedServices || [])
      .map((id) => specialServices?.find((s) => s.id === id))
      .filter(Boolean);

    const extrasLines =
      selectedExtras.length > 0
        ? selectedExtras
            .map((extra) => {
              const pricePerPerson = parseCOP(extra?.individualPrice || "");
              const totalExtra = pricePerPerson * totalPeople;
              return `• ${extra.name2}: ${extra.individualPrice} x ${totalPeople} pax = ${totalExtra.toLocaleString(
                "es-CO"
              )}`;
            })
            .join("\n")
        : "• Ninguno";

    const baseTotal = calculateBaseTotal();
    const extrasTotal = calculateExtrasTotal();
    const tourTotal = calculateTourTotal();
    const grandTotal = calculateGrandTotal();

    const tourBlock = selectedTour
      ? `🏁 Ruta: ${tourNameText}\n` +
        `🏍️ Motos: ${singleMotos} individual(es) + ${doubleMotos} pareja(s)\n` +
        `👥 Cupos: ${seatsUsed}/${totalPeople}\n`
      : "";

    const destObj = destinations.find(d => d.id === (service.destinationId || selectedTour?.destinationId));
    const destName = destObj ? `${destObj.name} (${destObj.country})` : "Medellín (Colombia)";

    const message = encodeURIComponent(
      `🔥 ¡RESERVA - 4 AVENTURAS INTERNATIONAL! 🔥\n\n` +
        `📍 DESTINO: ${destName}\n` +
        `🎯 COMBO TOTAL: "${comboName}"\n` +
        `💵 MONEDA: ${currency}\n` +
        `📅 Fecha: ${dateStr}\n` +
        `👥 Adultos: ${adults}${childrenInfo}\n` +
        `👨‍👩‍👧‍👦 Total personas: ${totalPeople}\n\n` +
        (tourBlock ? `${tourBlock}\n` : "") +
        `💰 Estimados (${currency}):\n` +
        `• ${service.name2}: ${formatPrice(baseTotal)}\n` +
        (extrasTotal > 0 ? `• ${extrasName2Text} ${totalPeople} pax: ${formatPrice(extrasTotal)}\n` : "") +
        (tourTotal > 0 ? `• RUTA (CUATRIMOTO): ${formatPrice(tourTotal)}\n` : "") +
        `• TOTAL FINAL: ${formatPrice(grandTotal)}\n\n` +
        `📋 Por favor confirmar disponibilidad y cotización final.\n\n` +
        `🌐 ¡Enviado desde 4 Aventuras International!`
    );

    const cleanNumber = String(whatsappNumber).replace(/\D/g, "");
    window.open(`https://wa.me/${cleanNumber}?text=${message}`, "_blank");
    onClose();
  };

  if (!isOpen || !service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Teko:wght@400;500;600;700&display=swap');
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(30px) scale(0.95); } to { opacity: 1; transform: translateY(0) scale(1); } }
        .animate-fade { animation: fadeIn 0.3s ease; }
        .animate-slide { animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
        .glass-dark {
          background: rgba(15, 15, 20, 0.75);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.06);
        }
        .offroad-text { font-family: 'Teko', sans-serif; letter-spacing: 0.5px; }
        .metal-border {
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(20, 20, 25, 0.6);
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
          <button
            onClick={onClose}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 p-2 sm:p-2.5 rounded-lg bg-[#1a1a1a]/80 hover:bg-[#E52922]/20 border border-white/5 transition-all duration-300 z-50 group cursor-pointer"
            style={{ pointerEvents: "auto" }}
          >
            <X className="h-5 w-5 sm:h-6 sm:w-6 text-white/80 group-hover:text-[#E52922] group-hover:rotate-90 transition-all duration-300 pointer-events-none" />
          </button>

          <div className="relative z-10 mb-4 sm:mb-5 md:mb-6">
            <div className="mb-3 sm:mb-4">
              <h3 className="text-lg sm:text-xl md:text-2xl font-black text-[#FFFFFF] mb-1 offroad-text uppercase tracking-wide ">
                ARMA TU COMBO: 
                <span className="font-bold text-white offroad-text uppercase"> {comboName}</span>
              </h3>
              <div className="h-0.5 w-16 bg-[#E52922]"></div>
            </div>

            <div className="inline-flex items-center px-2 sm:px-3 py-0.5 sm:py-1 rounded-md border border-[#FFFF]/30 mb-2 sm:mb-3">
              <span className="text-[10px] sm:text-xs text-[#FFFF] uppercase tracking-widest font-bold offroad-text">
                PASO {currentStep} DE {totalSteps}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-1 tracking-tight offroad-text">
              {currentStep === 1 && "SELECCIONA LA FECHA"}
              {currentStep === 2 && "¿CUÁNTAS PERSONAS?"}
              {currentStep === 3 && "SERVICIOS EXTRA"}
              {currentStep === 4 && "CUATRIMOTOS - SELECCIONA TU RUTA"}
              {currentStep === 5 && "RESUMEN FINAL"}
            </h2>
          </div>

          <div className="relative flex gap-2">
            {[...Array(totalSteps)].map((_, i) => (
              <div key={i} className="relative flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                <div
                  className={`absolute inset-0 rounded-full transition-all duration-500 ${
                    i < currentStep ? "bg-[#E52922] w-full" : "w-0"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 flex-1 overflow-y-auto">
          {/* Step 1 */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
                  className="p-2.5 hover:bg-[#E52922]/10 border border-white/5 rounded-lg transition-all duration-300 group"
                >
                  <ChevronLeft className="h-5 w-5 text-white/60 group-hover:text-[#E52922] transition-colors" />
                </button>

                <span className="font-bold text-lg text-white offroad-text">
                  {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                </span>

                <button
                  onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
                  className="p-2.5 hover:bg-[#E52922]/10 border border-white/5 rounded-lg transition-all duration-300 group"
                >
                  <ChevronRight className="h-5 w-5 text-white/60 group-hover:text-[#E52922] transition-colors" />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center mb-2">
                {dayNames.map((day) => (
                  <div key={day} className="text-xs font-bold text-white/40 py-2 offroad-text">
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: startingDayOfWeek }).map((_, i) => (
                  <div key={`empty-${i}`} />
                ))}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const disabled = isDateDisabled(day);
                  const isSelected =
                    selectedDate &&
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
                        ${
                          disabled
                            ? "text-white/20 cursor-not-allowed bg-[#1a1a1a]/30 border-white/5"
                            : isSelected
                            ? "bg-[#FFFF] text-gray-500 border-[#E52922] scale-110"
                            : "hover:bg-[#FFFFF]/20 text-gray-500 border-white/5 hover:border-[#E52922]/50 hover:scale-105"
                        }
                      `}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 2 */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div className="metal-border rounded-lg p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg border border-[#E52922]/30">
                      <Users className="h-5 w-5 text-[#FFFFFF]" />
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
                    <span className="text-3xl font-bold text-[#FFFFFF] w-10 text-center offroad-text">{adults}</span>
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
                    <div className="p-2.5 rounded-lg border border-[#FF4500]/30">
                      <Baby className="h-5 w-5 text-[#FFFFFF]" />
                    </div>
                    <div>
                      <span className="font-bold text-white block offroad-text">MENOR</span>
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
                    <span className="text-3xl font-bold text-[#FFFFFF] w-10 text-center offroad-text">{children}</span>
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

          {/* Step 3 */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <p className="text-xs sm:text-sm text-white/80 mb-3 sm:mb-4 flex items-center gap-2 offroad-text">
                <span className="text-[#E52922]">▸</span>
                OPCIONAL - MEJORA TU EXPERIENCIA
              </p>

              <div className="grid grid-cols-1 gap-3">
                {availableExtras?.map((extra) => (
                  <button
                    key={extra.id}
                    onClick={() => toggleService(extra.id)}
                    className={`relative overflow-hidden rounded-lg border-2 transition-all duration-300 group
                      ${
                        selectedServices.includes(extra.id)
                          ? "border-[#E52922] bg-[#E52922]/10"
                          : "border-[#1a1a1a] bg-transparent hover:border-[#E52922]/50 hover:bg-[#E52922]/5"
                      }`}
                  >
                    <div className="absolute inset-0 opacity-25">
                      <div className="absolute inset-0 bg-gradient-to-r from-black to-black/10 to-transparent z-10"></div>
                      <img
                        src={extra.image || "https://via.placeholder.com/400x200"}
                        alt={extra.name2}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>

                    <div className="relative z-20 p-4 flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="font-bold text-white mb-1 text-sm offroad-text uppercase leading-tight flex items-center gap-2">
                          {selectedServices.includes(extra.id) && (
                            <span className="flex items-center justify-center w-5 h-5 bg-[#E52922] rounded-full">
                              <Check className="w-3 h-3 text-white" />
                            </span>
                          )}
                          {extra.name2}
                        </h4>
                      </div>

                      <div className="text-right">
                        <div className="px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-lg bg-[#1a1a1a] border border-white/10 hover:border-[#FF5404]/50 transition-all duration-300 font-bold text-white/80 group offroad-text uppercase tracking-wide text-xs sm:text-sm">
                          {formatPrice(extra.individualPrice)}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: RUTA + MOTOS */}
          {currentStep === 4 && (
            <div className="space-y-5">
              <div>
                <p className="text-xs sm:text-sm text-white/80 mb-3 flex items-center gap-2 offroad-text">
                  <span className="text-[#E52922]">▸</span>
                  SELECCIONA LA RUTA (OBLIGATORIO)
                </p>

                <div className="grid grid-cols-1 gap-3">
                  {availableTours.length === 0 ? (
                    <div className="p-3 rounded-lg border border-white/10 bg-[#1a1a1a]/40">
                      <p className="text-xs text-white/70 offroad-text">
                        No hay rutas disponibles para este servicio (revisa service.toursPermitidos).
                      </p>
                    </div>
                  ) : (
                    availableTours.map((tour) => {
                      const selected = tour.id === selectedTourId;
                      return (
                        <button
                          key={tour.id}
                          onClick={() => handleSelectTour(tour.id)}
                          className={`relative overflow-hidden rounded-lg border-2 transition-all duration-300 group
                            ${
                              selected
                                ? "border-[#E52922] bg-[#E52922]/10"
                                : "border-[#1a1a1a] bg-transparent hover:border-[#E52922]/50 hover:bg-[#E52922]/5"
                            }`}
                        >
                          <div className="absolute inset-0 opacity-25">
                            <div className="absolute inset-0 bg-gradient-to-r from-black to-black/10 to-transparent z-10"></div>
                            <img
                              src={tour.image || "https://via.placeholder.com/400x200"}
                              alt={tour.name}
                              className="w-full h-full object-cover object-center"
                            />
                          </div>

                          <div className="relative z-20 p-4 flex items-center justify-between gap-3">
                            <div className="flex-1">
                              <h4 className="font-bold text-white mb-1 text-sm offroad-text uppercase leading-tight flex items-center gap-2">
                                {selected && (
                                  <span className="flex items-center justify-center w-5 h-5 bg-[#E52922] rounded-full">
                                    <Check className="w-3 h-3 text-white" />
                                  </span>
                                )}
                                {tour.name}
                              </h4>
                              <div className="text-[11px] text-white/70 offroad-text">
                                1 pax: {formatPrice(tour.price)} · 2 pax: {formatPrice(tour.price2)}
                              </div>
                            </div>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>

              <div className="metal-border rounded-lg p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-bold text-white offroad-text uppercase block">SELECCIÓN DE MOTOS</span>
                    <span className="text-xs text-white/60 offroad-text">
                      Debes asignar a {totalPeople} personas(s).
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-white/60 offroad-text">Personas asignadas:</div>
                    <div className="text-xl font-black text-white offroad-text">
                      {seatsUsed}/{totalPeople}
                    </div>
                  </div>
                </div>

                {!selectedTour ? (
                  <div className="p-3 rounded-lg border border-white/10 bg-[#1a1a1a]/40">
                    <p className="text-xs text-white/70 offroad-text">
                      Selecciona una ruta para habilitar la selección de motos.
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Individual */}
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-bold text-white offroad-text uppercase text-sm">MOTO INDIVIDUAL</div>
                        <div className="text-xs text-white/60 offroad-text">1 pax · {formatPrice(selectedTour.price)}</div>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setSingleMotos(Math.max(0, singleMotos - 1))}
                          disabled={singleMotos <= 0}
                          className={`p-2.5 rounded-lg border transition-all duration-300 group ${
                            singleMotos <= 0
                              ? "opacity-40 cursor-not-allowed border-white/5"
                              : "hover:bg-[#E52922]/10 border-white/10"
                          }`}
                        >
                          <Minus className="h-4 w-4 text-white/70 group-hover:text-[#E52922]" />
                        </button>

                        <span className="text-3xl font-bold text-[#FFFFFF] w-10 text-center offroad-text">
                          {singleMotos}
                        </span>

                        <button
                          onClick={() => setSingleMotos(singleMotos + 1)}
                          disabled={seatsUsed + 1 > totalPeople}
                          className={`p-2.5 rounded-lg border transition-all duration-300 group ${
                            seatsUsed + 1 > totalPeople
                              ? "opacity-40 cursor-not-allowed border-white/5"
                              : "hover:bg-[#E52922]/10 border-white/10"
                          }`}
                        >
                          <Plus className="h-4 w-4 text-white/70 group-hover:text-[#E52922]" />
                        </button>
                      </div>
                    </div>

                    {/* Pareja */}
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-bold text-white offroad-text uppercase text-sm">MOTO PAREJA</div>
                        <div className="text-xs text-white/60 offroad-text">2 pax · {formatPrice(selectedTour.price2)}</div>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setDoubleMotos(Math.max(0, doubleMotos - 1))}
                          disabled={doubleMotos <= 0}
                          className={`p-2.5 rounded-lg border transition-all duration-300 group ${
                            doubleMotos <= 0
                              ? "opacity-40 cursor-not-allowed border-white/5"
                              : "hover:bg-[#E52922]/10 border-white/10"
                          }`}
                        >
                          <Minus className="h-4 w-4 text-white/70 group-hover:text-[#E52922]" />
                        </button>

                        <span className="text-3xl font-bold text-[#FFFFFF] w-10 text-center offroad-text">
                          {doubleMotos}
                        </span>

                        <button
                          onClick={() => setDoubleMotos(doubleMotos + 1)}
                          disabled={seatsUsed + 2 > totalPeople}
                          className={`p-2.5 rounded-lg border transition-all duration-300 group ${
                            seatsUsed + 2 > totalPeople
                              ? "opacity-40 cursor-not-allowed border-white/5"
                              : "hover:bg-[#E52922]/10 border-white/10"
                          }`}
                        >
                          <Plus className="h-4 w-4 text-white/70 group-hover:text-[#E52922]" />
                        </button>
                      </div>
                    </div>

                    <div className="h-px bg-white/5"></div>

                    

                    <div className="flex justify-between items-center">
                      <span className="text-xs text-white/60 offroad-text uppercase">Total ruta:</span>
                      <span className="font-black text-white offroad-text text-lg">
                        {calculateTourTotal().toLocaleString("es-CO")}
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Step 5 */}
          {currentStep === 5 && (
            <div className="space-y-4">
              <div className="metal-border rounded-lg p-5 space-y-3">
                <div className="flex justify-between items-center py-2">
                  <span className="text-xs sm:text-sm text-white/50 font-medium offroad-text">COMBO</span>
                  <span className="font-bold text-white offroad-text uppercase text-right">{comboName}</span>
                </div>

                <div className="h-px bg-white/5"></div>

                <div className="flex justify-between items-center py-2">
                  <span className="text-xs sm:text-sm text-white/50 font-medium offroad-text">FECHA</span>
                  <span className="font-bold text-white offroad-text text-xs sm:text-sm">
                    {selectedDate?.toLocaleDateString("es-CO", { day: "numeric", month: "short", year: "numeric" }).toUpperCase()}
                  </span>
                </div>

                <div className="h-px bg-white/5"></div>

                <div className="flex justify-between items-center py-2">
                  <span className="text-xs sm:text-sm text-white/50 font-medium offroad-text">TOTAL PERSONAS</span>
                  <span className="font-bold text-[#FFFFFF] offroad-text text-xl sm:text-2xl">{totalPeople}</span>
                </div>

                <div className="h-px bg-[#E52922]/30 my-2"></div>

                <div className="pt-2 space-y-2">
                  <span className="text-xs font-bold text-[#E52922] block uppercase tracking-wider offroad-text">
                    RUTA Y MOTOS
                  </span>
                  <div className="flex justify-between items-center">
                    <span className="text-xs sm:text-sm text-white/50 font-medium offroad-text">RUTA</span>
                    <span className="font-bold text-white offroad-text uppercase text-right">{tourNameText || "—"}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs sm:text-sm text-white/50 font-medium offroad-text">MOTOS</span>
                    <span className="font-bold text-white offroad-text text-right">
                      {singleMotos} indiv. + {doubleMotos} pareja
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-6 bg-[#FF5404]/20 rounded-lg border-2 border-[#E52922]">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-white/70 offroad-text">
                    <span>{service.name2} {totalPeople} pax:</span>
                    <span className="font-bold text-white offroad-text">{formatPrice(calculateBaseTotal())}</span>
                  </div>

                  <div className="flex justify-between text-sm text-white/70 offroad-text">
                  
                    <span>{extrasName2Text ? ` ${extrasName2Text}` : ""} {totalPeople} pax:</span>
                    <span className="font-bold text-white offroad-text">{formatPrice(calculateExtrasTotal())}</span>
                  </div>

                  <div className="flex justify-between text-sm text-white/70 offroad-text">
                    <span>RUTA (CUATRIMOTO):</span>
                    <span className="font-bold text-white offroad-text">{formatPrice(calculateTourTotal())}</span>
                  </div>

                  <div className="h-px bg-white/20 my-2"></div>

                  <div className="flex justify-between text-sm text-white/70 offroad-text">
                    <span>TOTAL ESTIMADO ({currency}):</span>
                    <span className="text-2xl sm:text-3xl font-black text-white offroad-text">
                      {formatPrice(calculateGrandTotal())}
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
                className="px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-lg bg-[#1a1a1a] border border-white/10 hover:border-[#FF5404]/50 transition-all duration-300 font-bold text-white/80 group offroad-text uppercase tracking-wide text-xs sm:text-sm"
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
                  ${
                    canProceedFromStep(currentStep)
                      ? "bg-[#FF5404] text-white"
                      : "bg-[#FFFFFF] text-[#FF5404] cursor-not-allowed border border-white/5"
                  }
                `}
              >
                CONTINUAR
                <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            ) : (
              <button
                onClick={handleConfirmReservation}
                className="flex-1 px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-lg bg-gradient-to-b from-[#22c55e] to-[#16a34a] text-white font-bold shadow-lg shadow-green-500/30 hover:shadow-xl hover:shadow-green-500/50 transition-all duration-300 flex items-center justify-center gap-2 group hover:scale-105 offroad-text uppercase tracking-wide border border-green-400/30 text-xs sm:text-sm"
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

export default ServiceReservationModal;
