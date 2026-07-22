import React, { useState } from 'react';
import { MessageCircle, X, Sparkles } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const whatsappNumber = "33600000000";
  const defaultMsg = encodeURIComponent("Bonjour ALBA HAIR, j'aimerais avoir des informations sur vos produits capillaires.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${defaultMsg}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      
      {/* Quick Popover Preview */}
      {isOpen && (
        <div className="mb-3 p-4 rounded-2xl bg-white border border-[#EAE2D5] shadow-2xl max-w-xs w-72 animate-fadeIn text-xs space-y-3 relative">
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-2.5 right-2.5 text-gray-400 hover:text-gray-600"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 font-bold text-sm">
              AH
            </div>
            <div>
              <span className="font-serif-luxury text-sm font-bold text-[#2D1C13] block leading-tight">
                Maison ALBA HAIR
              </span>
              <span className="text-[10px] text-[#1E7E34] font-semibold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#25D366] animate-ping" />
                Conseillère en ligne
              </span>
            </div>
          </div>

          <p className="p-2.5 bg-[#FAF7F2] rounded-xl text-[#2D1C13]/80 leading-relaxed italic border border-[#EAE2D5]">
            "Besoin d'un conseil personnalisé pour vos cheveux ? Discutez directement avec notre experte !"
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 rounded-xl bg-[#25D366] text-white font-bold text-center block uppercase tracking-wider text-[11px] shadow-sm hover:bg-[#1E7E34]"
          >
            Démarrer la discussion
          </a>
        </div>
      )}

      {/* Floating Button Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative group p-3.5 rounded-full bg-[#25D366] text-white shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center"
        aria-label="Discussion WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
        
        {/* Pulsating Gold Ring */}
        <span className="absolute -inset-1 rounded-full bg-[#C5A059] opacity-30 animate-ping pointer-events-none" />

        {/* Badge Indicator */}
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#C5A059] border-2 border-white text-[9px] font-bold flex items-center justify-center">
          1
        </span>
      </button>

    </div>
  );
};
