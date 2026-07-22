import React, { useState } from 'react';
import { MapPin, Clock, Phone, MessageCircle, Navigation, ExternalLink, Sparkles, Building2, CheckCircle2 } from 'lucide-react';

export const BoutiqueLocationSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dakar' | 'paris'>('dakar');

  const locations = {
    dakar: {
      city: "Dakar, Sénégal",
      title: "Maison Flagship ALBA HAIR Dakar",
      address: "Sénégal, Dakar, Diamaguène, En face pharmacie AÏCHA",
      phone: "+221 77 000 00 00",
      whatsapp: "221770000000",
      hours: "Du Lundi au Samedi : 09h00 - 19h30 (Sans interruption)",
      gmapsUrl: "https://maps.google.com/?q=Diamaguene+Pharmacie+Aicha+Dakar+Senegal",
      embedIframe: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15433.0!2d-17.333!3d14.750!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xec1000000000000%3A0x0!2sDiamagu%C3%A8ne%2C%20Dakar!5e0!3m2!1sfr!2ssn!4v1700000000000!5m2!1sfr!2ssn",
      features: ["Diagnostic capillaire offert sur place", "Tester toutes les huiles et baumes", "Retrait immédiat des commandes (Click & Collect)"]
    },
    paris: {
      city: "Paris, France",
      title: "Showroom Conseils & Retrait ALBA PARIS",
      address: "14 Rue de la Paix, 75002 Paris, France",
      phone: "+33 1 40 00 00 00",
      whatsapp: "33600000000",
      hours: "Du Mardi au Samedi : 10h00 - 19h00 (Sur rendez-vous)",
      gmapsUrl: "https://maps.google.com/?q=Rue+de+la+Paix+Paris",
      embedIframe: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.502!2d2.3312!3d48.8687!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e3300000000%3A0x0!2sRue%20de%20la%20Paix%2C%2075002%20Paris!5e0!3m2!1sfr!2sfr!4v1700000000000!5m2!1sfr!2sfr",
      features: ["Consultations sur rendez-vous", "Remise en main propre", "Espace test cosmétique"]
    }
  };

  const currentLoc = locations[activeTab];

  return (
    <section id="notre-boutique" className="py-20 sm:py-28 bg-[#FAF7F2] relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#C5A059]/30 shadow-sm text-xs font-bold uppercase tracking-widest text-[#C5A059]">
            <Building2 className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Notre Boutique & Showroom</span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2D1C13]">
            Venez Vivre l'Expérience <span className="text-gradient-gold">ALBA HAIR</span>
          </h2>

          <p className="text-sm sm:text-base text-[#2D1C13]/80 leading-relaxed font-light">
            Rencontrez nos conseillères capillaires en boutique, testez les textures de nos soins botaniques et bénéficiez d'un bilan personnalisé.
          </p>

          {/* Toggle Dakar / Paris */}
          <div className="inline-flex p-1.5 rounded-full bg-[#2D1C13] text-white shadow-lg mt-4">
            <button
              onClick={() => setActiveTab('dakar')}
              className={`px-6 py-2 rounded-full text-xs font-bold transition-all ${activeTab === 'dakar' ? 'bg-[#C5A059] text-white shadow-md' : 'text-gray-300 hover:text-white'}`}
            >
              🇸🇳 Boutique Dakar (Flagship)
            </button>
            <button
              onClick={() => setActiveTab('paris')}
              className={`px-6 py-2 rounded-full text-xs font-bold transition-all ${activeTab === 'paris' ? 'bg-[#C5A059] text-white shadow-md' : 'text-gray-300 hover:text-white'}`}
            >
              🇫🇷 Showroom Paris
            </button>
          </div>
        </div>

        {/* Main Grid: Location Details + Google Maps Integration (Requirement 13) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: Info Details Card */}
          <div className="lg:col-span-5 bg-white p-8 sm:p-10 rounded-3xl border border-[#EAE2D5] shadow-xl flex flex-col justify-between space-y-6">
            
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#C5A059] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> {currentLoc.city}
                </span>
                <h3 className="font-serif-luxury text-2xl font-bold text-[#2D1C13] mt-1">
                  {currentLoc.title}
                </h3>
              </div>

              {/* Exact Address */}
              <div className="flex items-start space-x-3.5 p-3.5 bg-[#FAF7F2] rounded-2xl border border-[#EAE2D5]">
                <MapPin className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[11px] font-bold text-[#2D1C13]/60 uppercase block">Adresse Officielle :</span>
                  <p className="text-xs font-semibold text-[#2D1C13] leading-relaxed">
                    {currentLoc.address}
                  </p>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="flex items-start space-x-3.5 p-3.5 bg-[#FAF7F2] rounded-2xl border border-[#EAE2D5]">
                <Clock className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[11px] font-bold text-[#2D1C13]/60 uppercase block">Horaires d'Ouverture :</span>
                  <p className="text-xs font-semibold text-[#2D1C13] leading-relaxed">
                    {currentLoc.hours}
                  </p>
                </div>
              </div>

              {/* Telephone */}
              <div className="flex items-start space-x-3.5 p-3.5 bg-[#FAF7F2] rounded-2xl border border-[#EAE2D5]">
                <Phone className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[11px] font-bold text-[#2D1C13]/60 uppercase block">Ligne Téléphonique Directe :</span>
                  <a href={`tel:${currentLoc.phone}`} className="text-xs font-bold text-[#C5A059] hover:underline">
                    {currentLoc.phone}
                  </a>
                </div>
              </div>

              {/* In-Store Benefits */}
              <div className="space-y-2 pt-2">
                <span className="text-[11px] font-bold text-[#2D1C13] uppercase block">Services Disponibles en Boutique :</span>
                {currentLoc.features.map((feat, i) => (
                  <div key={i} className="flex items-center space-x-2 text-xs text-[#2D1C13]/80">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-[#EAE2D5] grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={`https://wa.me/${currentLoc.whatsapp}?text=${encodeURIComponent("Bonjour ALBA HAIR, j'aimerais avoir des informations sur votre boutique.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 rounded-xl bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 hover:bg-[#1E7E34] transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Boutique</span>
              </a>

              <a
                href={currentLoc.gmapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 rounded-xl bg-[#2D1C13] text-white font-bold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 hover:bg-[#3D2619] transition-colors shadow-sm"
              >
                <Navigation className="w-4 h-4 text-[#C5A059]" />
                <span>Itinéraire GPS</span>
              </a>
            </div>

          </div>

          {/* Right: Embedded Interactive Google Map */}
          <div className="lg:col-span-7 bg-[#2D1C13] rounded-3xl overflow-hidden border-2 border-[#C5A059]/40 shadow-2xl relative min-h-[420px] flex flex-col justify-between">
            
            {/* Real Map Frame / Custom Map Canvas Container */}
            <div className="relative w-full h-full min-h-[380px] bg-neutral-900 flex items-center justify-center">
              
              <iframe
                title={`Google Maps Localisation ALBA HAIR ${currentLoc.city}`}
                src={currentLoc.embedIframe}
                className="w-full h-full border-0 absolute inset-0 filter brightness-95 contrast-105"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              {/* Floating Map Label Badge */}
              <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-xl border border-[#C5A059] flex items-center space-x-2 text-xs font-bold text-[#2D1C13]">
                <MapPin className="w-4 h-4 text-red-600 animate-bounce" />
                <span>Maison ALBA HAIR - {currentLoc.city}</span>
              </div>

              {/* Floating Google Maps Link Button */}
              <a
                href={currentLoc.gmapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 z-10 bg-[#2D1C13] text-white hover:bg-[#C5A059] transition-colors px-4 py-2.5 rounded-xl shadow-2xl border border-white/20 text-xs font-bold flex items-center space-x-2"
              >
                <span>Ouvrir sur Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

            </div>

            {/* Bottom Bar inside Map */}
            <div className="p-4 bg-[#2D1C13] text-[#FAF7F2] border-t border-[#C5A059]/30 text-xs flex items-center justify-between">
              <span className="text-gray-300">
                Parking sécurisé & Espace Beauté à votre disposition.
              </span>
              <span className="text-[#C5A059] font-bold">
                Bienvenue chez ALBA HAIR
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
