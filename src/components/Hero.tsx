import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, Heart, Award, CheckCircle } from 'lucide-react';
import heroImg from '../assets/images/hero_hair_model_1784742050697.jpg';

interface HeroProps {
  onDiscoverClick: () => void;
  onOpenDiagnostic: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onDiscoverClick, onOpenDiagnostic }) => {
  return (
    <section id="accueil" className="relative min-h-[92vh] pt-28 pb-16 flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#FAF7F2] via-[#F5EFE6] to-[#FAF7F2]">
      {/* Decorative subtle ambient lights */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-[#F9ECEC] rounded-full blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#EFE3D3] rounded-full blur-3xl opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F9ECEC] border border-[#E8C4C4] text-[#2D1C13] text-xs sm:text-sm font-medium tracking-wide shadow-xs animate-fadeIn">
              <Sparkles className="w-4 h-4 text-[#C5A059]" />
              <span>Cosmétique Capillaire Naturelle & Haut de Gamme</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#2D1C13] leading-[1.12] tracking-tight">
              Révélez la beauté <br className="hidden sm:inline" />
              naturelle de vos cheveux <br />
              <span className="text-[#C5A059] italic font-normal">avec ALBA HAIR</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-[#2D1C13]/80 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Des soins capillaires conçus pour nourrir, réparer et sublimer vos cheveux. Profitez d'ingrédients botaniques d'exception pour une chevelure lumineuse, fortifiée et pleine de vitalité.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                id="hero-discover-btn"
                onClick={onDiscoverClick}
                className="w-full sm:w-auto px-8 py-4 rounded-full btn-gold font-semibold text-sm tracking-wide flex items-center justify-center gap-3 group shadow-lg"
              >
                <span>Découvrir nos produits</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="hero-diagnostic-btn"
                onClick={onOpenDiagnostic}
                className="w-full sm:w-auto px-8 py-4 rounded-full btn-rose font-medium text-sm tracking-wide flex items-center justify-center gap-2 shadow-sm"
              >
                <Sparkles className="w-4 h-4 text-[#C5A059]" />
                <span>Diagnostic Capillaire Offert</span>
              </button>
            </div>

            {/* Trust Highlights Row */}
            <div className="pt-6 border-t border-[#EAE2D5] grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-medium text-[#2D1C13]/80">
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <CheckCircle className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>100% Ingrédients Naturels</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <ShieldCheck className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>Sans Sulfates ni Silicone</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start col-span-2 sm:col-span-1">
                <Award className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>Résultats Dès 14 Jours</span>
              </div>
            </div>

          </div>

          {/* Right Image Container */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Gold framing border offset */}
              <div className="absolute -inset-2 rounded-3xl border-2 border-[#C5A059]/40 transform translate-x-3 translate-y-3 pointer-events-none" />

              {/* Main Image */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] bg-[#EAE2D5]">
                <img
                  src={heroImg}
                  alt="Femme aux cheveux magnifiques - ALBA HAIR"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Subtle gradient overlay at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#2D1C13]/40 via-transparent to-transparent pointer-events-none" />

                {/* Floating Satisfaction Badge */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl glass-panel border border-white/60 shadow-lg flex items-center justify-between backdrop-blur-md">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-[#F9ECEC] flex items-center justify-center text-[#C5A059]">
                      <Heart className="w-5 h-5 fill-[#C5A059]" />
                    </div>
                    <div>
                      <div className="font-serif-luxury text-lg font-bold text-[#2D1C13]">
                        4.9 / 5 étoiles
                      </div>
                      <div className="text-xs text-[#2D1C13]/70">
                        +2 500 clientes satisfaites en 2026
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#C5A059] uppercase tracking-wider bg-[#2D1C13] text-white px-2.5 py-1 rounded-md">
                    ALBA
                  </span>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
