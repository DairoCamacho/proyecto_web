import React, { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { MessageCircle, Phone, Mail, MapPin, Send, Flame, Target, Bike, Zap } from "lucide-react";
import { businessInfo, whatsappNumber } from "../data/mock";
import { useToast } from "../hooks/use-toast";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const { toast } = useToast();

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Create WhatsApp message
    const whatsappMessage = encodeURIComponent(
      `🔥 NUEVO CONTACTO - 4 AVENTURAS INTERNATIONAL 🔥\n\n` +
      `👤 Nombre: ${formData.name}\n` +
      `📧 Email: ${formData.email}\n` +
      `📱 Teléfono: ${formData.phone}\n\n` +
      `💬 Mensaje:\n${formData.message}\n\n` +
      `¡Enviado desde 4 Aventuras International!`
    );

    // Open WhatsApp
    const cleanNumber = String(whatsappNumber).replace(/\D/g, "");
    window.open(`https://wa.me/${cleanNumber}?text=${whatsappMessage}`, "_blank");
    
    // Show success toast
    toast({
      title: "¡Mensaje enviado!",
      description: "Te redirigimos a WhatsApp para completar el envío.",
    });

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      message: ""
    });
  };

  const handleDirectWhatsApp = () => {
    const message = encodeURIComponent("¡Hola! Me gustaría obtener más información sobre sus actividades y tours internacionales.");
    const cleanNumber = String(whatsappNumber).replace(/\D/g, "");
    window.open(`https://wa.me/${cleanNumber}?text=${message}`, "_blank");
  };

  return (
    <section id="contacto" className="py-16 md:py-20 bg-gradient-to-b from-black via-[#0a0a0a] to-black relative overflow-hidden">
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
      `}</style>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#FF5404]/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-40 right-10 w-40 h-40 bg-[#E10000]/10 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-10 md:mb-12">
          <div className="flex items-center justify-center gap-3 md:gap-4 mb-4 md:mb-5">
            <Flame className="w-6 h-6 md:w-8 md:h-8 text-[#FF5404] animate-pulse-slow" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white" style={{ letterSpacing: '0.15em', fontFamily: 'Black Ops One, sans-serif' }}>
              ¡CONTACTA <span className="text-[#FF5404]">AHORA!</span>
            </h2>
            <Flame className="w-6 h-6 md:w-8 md:h-8 text-[#E52922] animate-pulse-slow" style={{animationDelay: '1.5s'}} />
          </div>
          <p className="text-sm md:text-base lg:text-lg text-gray-300 max-w-3xl mx-auto font-semibold" style={{ fontFamily: 'Barlow, sans-serif' }}>
            Reserva tu aventura extrema o pregúntanos cualquier duda. ¡La adrenalina te espera!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="metallic-card rounded-xl md:rounded-2xl">
            <CardHeader className="text-center border-b border-[#071925] pb-4 md:pb-5">
              <CardTitle className="text-2xl md:text-3xl font-black text-white flex items-center justify-center gap-3" style={{ fontFamily: 'Black Ops One, sans-serif', letterSpacing: '0.05em' }}>
                <div className="w-8 h-8 md:w-10 md:h-10 bg-[#E10000] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Send className="w-4 h-4 md:w-5 md:h-5 text-white" />
                </div>
                ENVÍA TU MENSAJE
              </CardTitle>
              <p className="text-gray-300 font-medium mt-2 text-xs md:text-sm" style={{ fontFamily: 'Barlow, sans-serif' }}>
                Completa el formulario y te contactaremos vía WhatsApp
              </p>
            </CardHeader>
            
            <CardContent className="space-y-4 md:space-y-5 pt-5 md:pt-6 p-4 md:p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Input
                    type="text"
                    name="name"
                    placeholder="Tu nombre completo"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="bg-black/40 border-2 border-[#071925] focus:border-[#FF5404] transition-colors duration-200 text-white placeholder:text-gray-500 h-11 md:h-12"
                    style={{ fontFamily: 'Barlow, sans-serif' }}
                  />
                </div>

                <div>
                  <Input
                    type="email"
                    name="email"
                    placeholder="tu@email.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="bg-black/40 border-2 border-[#071925] focus:border-[#FF5404] transition-colors duration-200 text-white placeholder:text-gray-500 h-11 md:h-12"
                    style={{ fontFamily: 'Barlow, sans-serif' }}
                  />
                </div>

                <div>
                  <Input
                    type="tel"
                    name="phone"
                    placeholder="Tu número de teléfono"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="bg-black/40 border-2 border-[#071925] focus:border-[#FF5404] transition-colors duration-200 text-white placeholder:text-gray-500 h-11 md:h-12"
                    style={{ fontFamily: 'Barlow, sans-serif' }}
                  />
                </div>

                <div>
                  <Textarea
                    name="message"
                    placeholder="Cuéntanos sobre tu aventura ideal. ¿Qué tour te interesa? ¿Tienes experiencia previa?"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="bg-black/40 border-2 border-[#071925] focus:border-[#FF5404] transition-colors duration-200 resize-none text-white placeholder:text-gray-500"
                    style={{ fontFamily: 'Barlow, sans-serif' }}
                  />
                </div>

                <Button 
                  type="submit"
                  className="w-full glass-overlay border-2 border-[#E10000] text-white hover:border-[#FF5404] hover:bg-transparent py-5 md:py-6 transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 rounded-xl"
                  style={{ fontFamily: 'Teko, sans-serif', letterSpacing: '0.1em' }}
                >
                  <Send className="h-4 w-4 md:h-5 md:w-5" />
                  ENVIAR VÍA WHATSAPP
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="space-y-6 md:space-y-8">
            {/* WhatsApp Direct */}
            <Card className="metallic-card rounded-xl md:rounded-2xl">
              <CardContent className="p-6 md:p-8 text-center">
                <div className="mb-4 inline-block p-3 md:p-4 rounded-xl bg-green-600">
                  <MessageCircle className="h-10 h-10 md:h-12 md:w-12 text-white" />
                </div>
                <h3 className="text-xl md:text-2xl font-black text-white mb-2" style={{ fontFamily: 'Black Ops One, sans-serif', letterSpacing: '0.05em' }}>
                  ¡CHATEA DIRECTO!
                </h3>
                <p className="text-gray-300 mb-5 md:mb-6 font-medium text-sm md:text-base" style={{ fontFamily: 'Barlow, sans-serif' }}>
                  Contacto inmediato vía WhatsApp para reservas urgentes
                </p>
                <Button 
                  onClick={handleDirectWhatsApp}
                  className="glass-overlay border-2 border-green-600 text-white hover:border-green-500 hover:bg-transparent font-black py-4 md:py-5 px-6 md:px-8 transform hover:scale-110 transition-all duration-300 rounded-xl"
                  style={{ fontFamily: 'Teko, sans-serif', letterSpacing: '0.1em' }}
                >
                  <MessageCircle className="h-4 w-4 md:h-5 md:w-5 mr-2" />
                  ABRIR WHATSAPP
                </Button>
              </CardContent>
            </Card>

            {/* Business Info */}
            <Card className="metallic-card rounded-xl md:rounded-2xl">
              <CardContent className="p-6 md:p-8 space-y-5 md:space-y-6">
                <div className="text-center mb-4 md:mb-6 pb-4 md:pb-6 border-b border-[#071925]">
                  <h3 className="text-2xl md:text-3xl font-black text-white mb-2" style={{ fontFamily: 'Black Ops One, sans-serif', letterSpacing: '0.05em' }}>
                    {businessInfo.name}
                  </h3>
                  <p className="text-[#FF5404] font-bold text-sm md:text-base" style={{ fontFamily: 'Barlow, sans-serif' }}>
                    Tu aventura extrema comienza aquí
                  </p>
                </div>

                <div className="space-y-3 md:space-y-4">
                  <div className="feature-card p-3 md:p-4 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-[#FF5404]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Phone className="h-5 w-5 md:h-6 md:w-6 text-[#FF5404]" />
                      </div>
                      <span className="text-white font-bold text-sm md:text-base" style={{ fontFamily: 'Barlow, sans-serif' }}>
                        {businessInfo.phone || whatsappNumber}
                      </span>
                    </div>
                  </div>

                  <div className="feature-card p-3 md:p-4 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-[#E10000]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Mail className="h-5 w-5 md:h-6 md:w-6 text-[#E10000]" />
                      </div>
                      <span className="text-white font-bold text-sm md:text-base break-all" style={{ fontFamily: 'Barlow, sans-serif' }}>
                        {businessInfo.email}
                      </span>
                    </div>
                  </div>

                  <div className="feature-card p-3 md:p-4 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-[#FF5404]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin className="h-5 w-5 md:h-6 md:w-6 text-[#FF5404]" />
                      </div>
                      <span className="text-white font-bold text-sm md:text-base" style={{ fontFamily: 'Barlow, sans-serif' }}>
                        {businessInfo.location}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#071925] pt-5 md:pt-6">
                  <h4 className="font-black text-white mb-4 text-lg md:text-xl flex items-center gap-2" style={{ fontFamily: 'Teko, sans-serif', letterSpacing: '0.05em' }}>
                    <div className="w-6 h-6 md:w-7 md:h-7 bg-[#E10000] rounded-lg flex items-center justify-center flex-shrink-0">
                      <Zap className="w-3 h-3 md:w-4 md:h-4 text-white" />
                    </div>
                    ¿POR QUÉ ELEGIRNOS?
                  </h4>
                  <ul className="space-y-2 md:space-y-3">
                    <li className="flex items-center gap-3 p-2 md:p-3 rounded-lg feature-card">
                      <div className="w-2 h-2 md:w-2.5 md:h-2.5 bg-[#FF5404] rounded-full flex-shrink-0"></div>
                      <span className="text-gray-300 font-semibold text-xs md:text-sm" style={{ fontFamily: 'Barlow, sans-serif' }}>Equipos de última generación</span>
                    </li>
                    <li className="flex items-center gap-3 p-2 md:p-3 rounded-lg feature-card">
                      <div className="w-2 h-2 md:w-2.5 md:h-2.5 bg-[#E10000] rounded-full flex-shrink-0"></div>
                      <span className="text-gray-300 font-semibold text-xs md:text-sm" style={{ fontFamily: 'Barlow, sans-serif' }}>Guías certificados y experimentados</span>
                    </li>
                    <li className="flex items-center gap-3 p-2 md:p-3 rounded-lg feature-card">
                      <div className="w-2 h-2 md:w-2.5 md:h-2.5 bg-[#FF5404] rounded-full flex-shrink-0"></div>
                      <span className="text-gray-300 font-semibold text-xs md:text-sm" style={{ fontFamily: 'Barlow, sans-serif' }}>Seguridad máxima garantizada</span>
                    </li>
                    <li className="flex items-center gap-3 p-2 md:p-3 rounded-lg feature-card">
                      <div className="w-2 h-2 md:w-2.5 md:h-2.5 bg-[#E10000] rounded-full flex-shrink-0"></div>
                      <span className="text-gray-300 font-semibold text-xs md:text-sm" style={{ fontFamily: 'Barlow, sans-serif' }}>Paisajes increíbles y únicos</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
