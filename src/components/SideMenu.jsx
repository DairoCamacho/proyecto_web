import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';

const SideMenu = ({ audioSrc }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.3);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);

  // Auto-play cuando el componente se monta
  useEffect(() => {
    const playAudio = async () => {
      if (audioRef.current) {
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch (err) {
          console.log('Auto-play bloqueado. Esperando interacción del usuario.');
          
          const handleFirstClick = async () => {
            try {
              await audioRef.current.play();
              setIsPlaying(true);
              document.removeEventListener('click', handleFirstClick);
            } catch (error) {
              console.log('Error al reproducir:', error);
            }
          };
          document.addEventListener('click', handleFirstClick);
        }
      }
    };

    playAudio();
  }, []);

  // Auto-cerrar después de 3 segundos de inactividad
  useEffect(() => {
    let timer;
    if (isOpen) {
      timer = setTimeout(() => {
        setIsOpen(false);
      }, 3000);
    }
    return () => clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(err => {
          console.log('Error al reproducir:', err);
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (newVolume > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Black+Ops+One&family=Teko:wght@700&display=swap');

        @keyframes slideIn {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        .glass-overlay {
          background: rgba(0, 0, 0, 0.37);
          backdrop-filter: blur(8px);
        }

        .glass-overlay:hover {
          background: rgba(0, 0, 0, 0.37);
          backdrop-filter: blur(8px);
        }

        .side-menu-panel {
          animation: slideIn 0.3s ease-out forwards;
        }

        .pulse-button {
          animation: pulse 2s ease-in-out infinite;
        }

        .vertical-text {
          writing-mode: vertical-rl;
          text-orientation: mixed;
          letter-spacing: 0.2em;
        }

        .volume-slider {
          -webkit-appearance: none;
          width: 100%;
          height: 4px;
          border-radius: 2px;
          background: linear-gradient(to right, 
            #E10000 0%, 
            #E10000 ${volume * 100}%, 
            #071925 ${volume * 100}%, 
            #071925 100%);
          outline: none;
          transition: all 0.3s ease;
        }

        .volume-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: #FF5404;
          cursor: pointer;
          border: 2px solid white;
          transition: all 0.3s ease;
        }

        .volume-slider::-webkit-slider-thumb:hover {
          background: #E10000;
          transform: scale(1.2);
        }

        .volume-slider::-moz-range-thumb {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: #FF5404;
          cursor: pointer;
          border: 2px solid white;
          transition: all 0.3s ease;
        }

        .volume-slider::-moz-range-thumb:hover {
          background: #E10000;
          transform: scale(1.2);
        }
      `}</style>

      <audio
        ref={audioRef}
        src={audioSrc}
        loop
        preload="auto"
        onEnded={() => setIsPlaying(false)}
      />

      {/* Botón de toggle - Pegado al borde izquierdo con texto vertical */}
      <div className="fixed left-0 top-1/2 -translate-y-1/2 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`glass-overlay border-2 border-l-0 ${
            isOpen ? 'border-[#FF5404]' : 'border-[#071925]'
          } hover:border-[#E10000] text-white py-4 px-3 rounded-r-xl transition-all duration-300 hover:scale-105 ${
            !isOpen ? 'pulse-button' : ''
          }`}
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
        >
          <div className="flex flex-col items-center gap-2">
            <Volume2 className="w-5 h-5 md:w-6 md:h-6 text-[#FF5404]" />
            <span 
              className="vertical-text text-white font-black text-sm md:text-base"
              style={{ fontFamily: 'Teko, sans-serif' }}
            >
              SONIDO
            </span>
          </div>
        </button>
      </div>

      {/* Panel lateral de controles */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Panel de música */}
          <div className="fixed left-0 top-1/2 -translate-y-1/2 z-50 side-menu-panel">
            <div className="glass-overlay border-2 border-l-0 border-[#071925] rounded-r-2xl p-4 md:p-6 min-w-[280px] md:min-w-[320px]">
              
              {/* Header */}
              <div className="mb-4 pb-4 border-b border-[#071925]">
                <h3
                  className="text-xl md:text-2xl font-black text-white text-center"
                  style={{ fontFamily: 'Black Ops One, sans-serif', letterSpacing: '0.05em' }}
                >
                  <span className="text-[#FF5404]">MÚSICA</span>
                </h3>
                <p className="text-xs text-gray-400 text-center mt-1" style={{ fontFamily: 'Teko, sans-serif' }}>
                  Controles de audio
                </p>
              </div>

              {/* Controles principales */}
              <div className="space-y-4">
                
                {/* Botones Play/Pause y Mute */}
                <div className="flex gap-3 justify-center">
                  <button
                    onClick={toggleMute}
                    className="glass-overlay border-2 border-[#071925] hover:border-[#FF5404] text-white p-3 md:p-4 rounded-xl transition-all duration-300 hover:scale-110 flex-1"
                    aria-label={isMuted ? "Activar sonido" : "Silenciar"}
                  >
                    {isMuted ? (
                      <VolumeX className="w-6 h-6 mx-auto" />
                    ) : (
                      <Volume2 className="w-6 h-6 mx-auto" />
                    )}
                  </button>

                  <button
                    onClick={togglePlay}
                    className={`glass-overlay border-2 ${
                      isPlaying ? 'border-[#E10000]' : 'border-[#071925]'
                    } hover:border-[#FF5404] text-white p-3 md:p-4 rounded-xl transition-all duration-300 hover:scale-110 flex-1`}
                    aria-label={isPlaying ? "Pausar música" : "Reproducir música"}
                  >
                    {isPlaying ? (
                      <Pause className="w-7 h-7 mx-auto" />
                    ) : (
                      <Play className="w-7 h-7 mx-auto ml-1" />
                    )}
                  </button>
                </div>

                {/* Control de volumen */}
                <div className="glass-overlay border-2 border-[#071925] rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <Volume2 className="w-5 h-5 text-[#FF5404] flex-shrink-0" />
                    <span className="text-white text-sm font-bold" style={{ fontFamily: 'Teko, sans-serif' }}>
                      VOLUMEN
                    </span>
                    <span className="text-white text-sm font-bold ml-auto" style={{ fontFamily: 'Teko, sans-serif' }}>
                      {Math.round(volume * 100)}%
                    </span>
                  </div>
                  
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={volume}
                    onChange={handleVolumeChange}
                    className="volume-slider"
                  />
                </div>

                {/* Estado de reproducción */}
                <div className="glass-overlay border-2 border-[#071925] rounded-xl p-3 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-[#E10000] animate-pulse' : 'bg-gray-500'}`}></div>
                    <span className="text-gray-300 text-xs font-bold" style={{ fontFamily: 'Teko, sans-serif' }}>
                      {isPlaying ? 'REPRODUCIENDO' : 'PAUSADO'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-4 pt-4 border-t border-[#071925] text-center">
                <p className="text-xs text-gray-400" style={{ fontFamily: 'Teko, sans-serif' }}>
                  🎵 Música de fondo 🎵
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default SideMenu;
