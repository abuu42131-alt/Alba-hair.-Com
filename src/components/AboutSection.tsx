import React from 'react';
import { Leaf, Award, HeartHandshake, Sparkles, Feather } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="apropos" className="py-24 bg-gradient-to-b from-[#F5EFE6] via-[#FAF7F2] to-[#FAF7F2] relative overflow-hidden">
      
      {/* Decorative floral subtle glows */}
      <div className="absolute top-10 right-0 w-80 h-80 bg-[#F9ECEC] rounded-full blur-3xl opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Composition */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Primary Image */}
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] bg-[#EAE2D5]">
                <img
                  src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800"
                  alt="ALBA HAIR - Routine Beauté Naturelle"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Floating Quote Badge */}
              <div className="absolute -bottom-8 -right-4 sm:-right-8 p-6 bg-white rounded-2xl shadow-xl border border-[#EAE2D5] max-w-xs backdrop-blur-md">
                <Sparkles className="w-6 h-6 text-[#C5A059] mb-2" />
                <p className="font-serif-luxury text-sm italic font-medium text-[#2D1C13]">
                  "Chaque goutte est un hommage à la force et à la noblesse de la chevelure féminine."
                </p>
                <span className="text-[10px] uppercase font-bold text-[#C5A059] tracking-widest block mt-2">
                  — La Maison ALBA
                </span>
              </div>

            </div>
          </div>

          {/* Right Column: Narrative & Values */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F9ECEC] text-[#2D1C13] text-xs font-semibold tracking-wider uppercase">
              <Feather className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Notre Histoire & Notre Philosophie</span>
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2D1C13] leading-tight">
              À Propos de <span className="text-[#C5A059]">ALBA HAIR</span>
            </h2>

            {/* Quote highlight from prompt */}
            <div className="p-5 rounded-2xl bg-[#F9ECEC]/80 border-l-4 border-[#C5A059] shadow-xs">
              <p className="font-serif-luxury text-lg sm:text-xl font-semibold text-[#2D1C13] leading-relaxed italic">
                "ALBA HAIR accompagne les femmes dans leur routine beauté avec des soins capillaires efficaces inspirés de la nature."
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#2D1C13]/80 leading-relaxed font-normal">
              Née de la passion pour la haute cosmétique et la richesse des actifs botaniques d'Afrique et du Méditerranée, ALBA HAIR conçoit des élixirs et rituels d'exception. Nous croyons fermement qu'aucun cheveu ne devrait être compromis par des substances chimiques agressives.
            </p>

            <p className="text-sm text-[#2D1C13]/80 leading-relaxed">
              Que vos cheveux soient ondulés, bouclés, frisés, crépus, colorés ou sensibilisés, nos formules ont été pensées pour sceller l'hydratation, réparer la fibre en profondeur et stimuler une repousse saine.
            </p>

            {/* Core Values Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-white border border-[#EAE2D5] space-y-1.5">
                <Leaf className="w-5 h-5 text-[#C5A059]" />
                <h4 className="font-serif-luxury text-base font-bold text-[#2D1C13]">Inspiration Nature</h4>
                <p className="text-xs text-[#2D1C13]/70">Ingrédients purs, huiles pures pressées à froid, extraits botaniques bio.</p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-[#EAE2D5] space-y-1.5">
                <Award className="w-5 h-5 text-[#C5A059]" />
                <h4 className="font-serif-luxury text-base font-bold text-[#2D1C13]">Efficacité Prouvée</h4>
                <p className="text-xs text-[#2D1C13]/70">Rituels testés sous contrôle dermatologique pour des résultats visibles dès 14 jours.</p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-[#EAE2D5] space-y-1.5">
                <HeartHandshake className="w-5 h-5 text-[#C5A059]" />
                <h4 className="font-serif-luxury text-base font-bold text-[#2D1C13]">Éthique & Cruelty-Free</h4>
                <p className="text-xs text-[#2D1C13]/70">Non testé sur les animaux, flacons recyclables et démarches éco-responsables.</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
