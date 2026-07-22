import React, { useState } from 'react';
import { Globe, Plane, Truck, Clock, ShieldCheck, MapPin, CheckCircle2, Sparkles, Navigation } from 'lucide-react';

export const InternationalShippingSection: React.FC = () => {
  const [selectedZone, setSelectedZone] = useState<'senegal' | 'afrique' | 'monde'>('senegal');

  const zonesData = {
    senegal: {
      title: "Livraison au Sénégal",
      delay: "24h à 48h",
      price: "1 500 FCFA à Dakar (Offerte dès 40 000 FCFA)",
      partners: "Livreurs express ALBA & Point Relais",
      payment: "Wave, Orange Money ou Paiement à la livraison",
      cities: ["Dakar", "Thiès", "Saint-Louis", "Sall", "Mbour", "Ziguinchor", "Touba", "Kaolack"]
    },
    afrique: {
      title: "Livraison en Afrique de l'Ouest & Centrale",
      delay: "48h à 72h Express",
      price: "Tarifs négociés bas selon le poids du colis",
      partners: "GP Express, DHL Africa & Chronopost",
      payment: "Wave, Orange Money, Carte Bancaire",
      cities: ["Abidjan (RCI)", "Bamako (Mali)", "Conakry (Guinée)", "Lomé (Togo)", "Cotonou (Bénin)", "Douala/Yaoundé (Cameroun)", "Libreville (Gabon)"]
    },
    monde: {
      title: "Livraison Internationale (Europe, Amérique, DOM-TOM)",
      delay: "3 à 5 Jours Ouvrés",
      price: "Livraison Sécurisée avec Suivi en Temps Réel",
      partners: "DHL Express, Colissimo & Chronopost International",
      payment: "Carte Visa, Mastercard, PayPal, Stripe",
      cities: ["France Métropolitaine", "Belgique & Suisse", "Canada & USA", "Guadeloupe, Martinique & Réunion", "Reste du Monde"]
    }
  };

  return (
    <section id="livraison-internationale" className="py-20 sm:py-28 bg-[#2D1C13] text-[#FAF7F2] relative overflow-hidden">
      
      {/* Decorative ambient background glows */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-[#C5A059]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-[#25D366]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#C5A059]/40 text-xs font-bold uppercase tracking-widest text-[#C5A059]">
            <Globe className="w-4 h-4 text-[#C5A059] animate-spin-slow" />
            <span>Réseau Logistique Mondial</span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            <span className="text-[#C5A059]">ALBA HAIR</span> livre partout dans le monde
          </h2>

          <p className="text-sm sm:text-base text-[#FAF7F2]/80 leading-relaxed font-light">
            Où que vous soyez, recevez vos soins capillaires précieux emballés dans nos coffrets protecteurs de haute parfumerie.
          </p>
        </div>

        {/* Interactive World Map SVG & Zone Selection Grid (Requirement 12) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          
          {/* Left: Zone Selection Buttons & Active Details */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="space-y-3">
              <button
                onClick={() => setSelectedZone('senegal')}
                className={`w-full p-4 rounded-2xl border text-left transition-all duration-300 flex items-center justify-between ${
                  selectedZone === 'senegal'
                    ? 'bg-white text-[#2D1C13] border-[#C5A059] shadow-xl ring-2 ring-[#C5A059]'
                    : 'bg-white/10 text-white border-white/10 hover:bg-white/15'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${selectedZone === 'senegal' ? 'bg-[#2D1C13] text-[#C5A059]' : 'bg-white/10 text-white'}`}>
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm">Sénégal (Express 24h)</h3>
                    <p className="text-[11px] opacity-75">Dakar, Thiès, Saint-Louis, Ziguinchor...</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full uppercase bg-[#25D366] text-white">
                  Local
                </span>
              </button>

              <button
                onClick={() => setSelectedZone('afrique')}
                className={`w-full p-4 rounded-2xl border text-left transition-all duration-300 flex items-center justify-between ${
                  selectedZone === 'afrique'
                    ? 'bg-white text-[#2D1C13] border-[#C5A059] shadow-xl ring-2 ring-[#C5A059]'
                    : 'bg-white/10 text-white border-white/10 hover:bg-white/15'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${selectedZone === 'afrique' ? 'bg-[#2D1C13] text-[#C5A059]' : 'bg-white/10 text-white'}`}>
                    <Navigation className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm">Afrique de l'Ouest & Centrale</h3>
                    <p className="text-[11px] opacity-75">Côte d'Ivoire, Mali, Cameroun, Gabon...</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full uppercase bg-[#C5A059] text-white">
                  48h-72h
                </span>
              </button>

              <button
                onClick={() => setSelectedZone('monde')}
                className={`w-full p-4 rounded-2xl border text-left transition-all duration-300 flex items-center justify-between ${
                  selectedZone === 'monde'
                    ? 'bg-white text-[#2D1C13] border-[#C5A059] shadow-xl ring-2 ring-[#C5A059]'
                    : 'bg-white/10 text-white border-white/10 hover:bg-white/15'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${selectedZone === 'monde' ? 'bg-[#2D1C13] text-[#C5A059]' : 'bg-white/10 text-white'}`}>
                    <Plane className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm">Livraison Internationale</h3>
                    <p className="text-[11px] opacity-75">Europe, Amérique, DOM-TOM, Asie...</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full uppercase bg-indigo-600 text-white">
                  DHL 3-5j
                </span>
              </button>
            </div>

            {/* Selected Zone Card Box */}
            <div className="p-6 rounded-2xl bg-white/10 border border-[#C5A059]/40 space-y-4">
              <h4 className="font-serif-luxury text-lg font-bold text-[#C5A059]">
                {zonesData[selectedZone].title}
              </h4>

              <div className="space-y-2 text-xs text-[#FAF7F2]/90">
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span>Délai estimé : <strong>{zonesData[selectedZone].delay}</strong></span>
                </div>

                <div className="flex items-center space-x-2">
                  <Truck className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span>Partenaires : {zonesData[selectedZone].partners}</span>
                </div>

                <div className="flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span>Règlement : {zonesData[selectedZone].payment}</span>
                </div>
              </div>

              {/* Destination Pills */}
              <div className="pt-2 border-t border-white/10">
                <span className="text-[10px] font-bold uppercase text-[#C5A059] block mb-2">Villes & Régions Desservies :</span>
                <div className="flex flex-wrap gap-1.5">
                  {zonesData[selectedZone].cities.map((city, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-full bg-white/15 text-[10px] font-medium text-white border border-white/10">
                      • {city}
                    </span>
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* Right: Animated World Map Graphic (SVG) */}
          <div className="lg:col-span-7 bg-[#23150E] p-6 sm:p-10 rounded-3xl border border-[#C5A059]/30 relative flex flex-col items-center justify-center min-h-[380px] shadow-2xl">
            
            {/* World Map Stylized SVG Illustration with Glowing Nodes */}
            <div className="relative w-full aspect-[16/9] max-w-lg flex items-center justify-center">
              
              <svg viewBox="0 0 1000 500" className="w-full h-full opacity-40">
                {/* World Map Outline Paths */}
                <path fill="#C5A059" d="M150 150 Q 200 100 280 140 T 350 220 T 250 380 T 150 250 Z" />
                <path fill="#C5A059" d="M450 180 Q 520 120 600 160 T 550 320 T 480 420 T 420 280 Z" />
                <path fill="#C5A059" d="M500 80 Q 600 50 720 100 T 800 180 T 650 220 Z" />
                <path fill="#C5A059" d="M750 250 Q 880 220 920 320 T 820 420 Z" />
              </svg>

              {/* Dakar Hub Pin (Main Origin) */}
              <div className="absolute top-[48%] left-[45%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-20 group">
                <div className="relative">
                  <div className="w-6 h-6 rounded-full bg-[#C5A059] text-white flex items-center justify-center shadow-lg font-bold text-[10px]">
                    AH
                  </div>
                  <span className="absolute -inset-2 rounded-full bg-[#C5A059] opacity-50 animate-ping pointer-events-none" />
                </div>
                <span className="text-[10px] font-bold text-[#C5A059] bg-black/80 px-2 py-0.5 rounded shadow mt-1 whitespace-nowrap">
                  Hub Principal ALBA (Dakar)
                </span>
              </div>

              {/* Destination Pulse Nodes */}
              {/* Abidjan / West Africa */}
              <div className="absolute top-[52%] left-[48%] flex items-center space-x-1">
                <span className="w-3 h-3 rounded-full bg-[#25D366] animate-pulse" />
                <span className="text-[9px] text-white font-mono hidden sm:inline">Abidjan/Bamako</span>
              </div>

              {/* Paris / Europe */}
              <div className="absolute top-[28%] left-[52%] flex items-center space-x-1">
                <span className="w-3 h-3 rounded-full bg-[#1DC2EC] animate-pulse" />
                <span className="text-[9px] text-white font-mono hidden sm:inline">Paris/Europe</span>
              </div>

              {/* New York / America */}
              <div className="absolute top-[32%] left-[28%] flex items-center space-x-1">
                <span className="w-3 h-3 rounded-full bg-purple-400 animate-pulse" />
                <span className="text-[9px] text-white font-mono hidden sm:inline">USA/Canada</span>
              </div>

              {/* Connecting Arc Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-[#C5A059]/60 stroke-dasharray-4">
                <path d="M 450 240 Q 480 180 520 140" fill="none" strokeWidth="2" />
                <path d="M 450 240 Q 360 200 280 160" fill="none" strokeWidth="2" />
                <path d="M 450 240 Q 465 250 480 260" fill="none" strokeWidth="2" />
              </svg>

            </div>

            {/* Bottom Real-time Tracking Badge */}
            <div className="mt-6 p-4 rounded-2xl bg-black/50 border border-[#C5A059]/30 text-center text-xs text-[#FAF7F2]/80 space-y-1">
              <span className="text-[#C5A059] font-bold block flex items-center justify-center gap-1.5">
                <Sparkles className="w-4 h-4" /> Numéro de suivi Colis fourni à chaque expedition
              </span>
              <p className="text-[11px] text-gray-400">
                Suivez votre commande en direct sur WhatsApp ou par email depuis la préparation jusqu'au pas de votre porte.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
