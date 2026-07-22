import React, { useState } from 'react';
import { BEFORE_AFTER_STORIES } from '../data/mockData';
import { Sparkles, Clock, UserCheck, CheckCircle2 } from 'lucide-react';

export const BeforeAfterGallery: React.FC = () => {
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);
  const currentStory = BEFORE_AFTER_STORIES[activeStoryIndex];

  return (
    <section id="avant-apres" className="py-24 bg-white border-y border-[#EAE2D5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F9ECEC] text-[#2D1C13] text-xs font-semibold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Galerie de Résultats Réels</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2D1C13]">
            Transformations Avant / Après
          </h2>
          <p className="text-sm sm:text-base text-[#2D1C13]/75 leading-relaxed">
            Découvrez la magie des soins ALBA HAIR à travers les résultats réels de nos clientes. De l'hydratation profonde à la repousse ciblée.
          </p>
        </div>

        {/* Tab selector for stories */}
        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          {BEFORE_AFTER_STORIES.map((story, idx) => (
            <button
              key={story.id}
              onClick={() => setActiveStoryIndex(idx)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
                activeStoryIndex === idx
                  ? 'bg-[#2D1C13] text-[#FAF7F2] shadow-md scale-105'
                  : 'bg-[#FAF7F2] text-[#2D1C13]/70 hover:bg-[#F5EFE6] border border-[#EAE2D5]'
              }`}
            >
              <span>{story.customerName}</span> • <span className="text-[#C5A059]">{story.hairType.split('/')[0]}</span>
            </button>
          ))}
        </div>

        {/* Main Showcase Card */}
        <div className="bg-[#FAF7F2] rounded-3xl p-6 sm:p-10 border border-[#EAE2D5] shadow-lg max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Visual Side-by-side Showcase */}
            <div className="lg:col-span-7">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-[#EAE2D5] bg-white">
                <img
                  src={currentStory.beforeImg}
                  alt={currentStory.title}
                  className="w-full h-80 sm:h-96 object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating Labels */}
                <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-lg tracking-wider uppercase">
                  Résultats Traitement
                </div>

                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-3 rounded-xl border border-white flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 font-semibold text-[#2D1C13]">
                    <Clock className="w-4 h-4 text-[#C5A059]" />
                    <span>Durée : {currentStory.duration}</span>
                  </div>
                  <span className="text-[#1E7E34] font-bold bg-emerald-100 px-2 py-0.5 rounded">
                    Résultat Garantis
                  </span>
                </div>
              </div>
            </div>

            {/* Story Details Column */}
            <div className="lg:col-span-5 space-y-6">
              
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#C5A059] uppercase mb-2">
                  <UserCheck className="w-4 h-4" />
                  <span>{currentStory.customerName} — {currentStory.hairType}</span>
                </div>

                <h3 className="font-serif-luxury text-2xl font-bold text-[#2D1C13] mb-3 leading-snug">
                  {currentStory.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#2D1C13]/80 leading-relaxed mb-6">
                  "{currentStory.description}"
                </p>
              </div>

              {/* Products Used in this routine */}
              <div className="space-y-3 pt-4 border-t border-[#EAE2D5]">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2D1C13] block">
                  Produits utilisés pour ce résultat :
                </span>
                <div className="flex flex-wrap gap-2">
                  {currentStory.usedProducts.map((p, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#EAE2D5] text-xs font-semibold text-[#2D1C13]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059]" />
                      {p}
                    </span>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
