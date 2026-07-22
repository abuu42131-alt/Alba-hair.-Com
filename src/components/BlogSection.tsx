import React, { useState } from 'react';
import { ARTICLES } from '../data/mockData';
import { Article } from '../types';
import { BookOpen, Clock, ArrowRight, Sparkles, X, User } from 'lucide-react';

export const BlogSection: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  return (
    <section id="blog" className="py-24 bg-gradient-to-b from-[#FAF7F2] via-[#F5EFE6] to-[#FAF7F2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F9ECEC] text-[#2D1C13] text-xs font-semibold tracking-wider uppercase">
            <BookOpen className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Magazine & Le Journal ALBA</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2D1C13]">
            Conseils Capillaires & Rituels
          </h2>
          <p className="text-sm sm:text-base text-[#2D1C13]/75 leading-relaxed">
            Nos expertes botaniques partagent leurs meilleurs secrets pour entretenir vos cheveux, booster la pousse et préserver votre beauté naturelle.
          </p>
        </div>

        {/* Articles Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ARTICLES.map((article) => (
            <article
              key={article.id}
              onClick={() => setSelectedArticle(article)}
              className="bg-white rounded-3xl overflow-hidden border border-[#EAE2D5] hover:border-[#C5A059] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer group"
            >
              <div>
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#EAE2D5]">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 bg-[#2D1C13] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                    {article.category}
                  </span>
                </div>

                {/* Body Content */}
                <div className="p-6">
                  <div className="flex items-center space-x-3 text-xs text-[#2D1C13]/60 mb-3">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#C5A059]" />
                      {article.readTime}
                    </span>
                    <span>•</span>
                    <span>{article.date}</span>
                  </div>

                  <h3 className="font-serif-luxury text-xl font-bold text-[#2D1C13] group-hover:text-[#C5A059] transition-colors leading-snug mb-3">
                    {article.title}
                  </h3>

                  <p className="text-xs text-[#2D1C13]/70 line-clamp-3 leading-relaxed mb-4">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              {/* Footer CTA */}
              <div className="px-6 pb-6 pt-0 flex items-center justify-between text-xs font-bold text-[#C5A059]">
                <span>Lire l'article complet</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>

            </article>
          ))}
        </div>

      </div>

      {/* Article Modal Reader */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-10 border border-[#EAE2D5] shadow-2xl relative">
            
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-[#FAF7F2] text-[#2D1C13] hover:bg-[#2D1C13] hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Article Header */}
            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3 text-xs text-[#C5A059] font-bold uppercase tracking-wider">
                <span>{selectedArticle.category}</span>
                <span>•</span>
                <span className="flex items-center gap-1 text-[#2D1C13]/60 font-normal">
                  <Clock className="w-3.5 h-3.5" /> {selectedArticle.readTime}
                </span>
              </div>

              <h2 className="font-serif-luxury text-2xl sm:text-4xl font-bold text-[#2D1C13] leading-tight">
                {selectedArticle.title}
              </h2>

              <div className="flex items-center space-x-2 text-xs text-[#2D1C13]/70 border-b border-[#EAE2D5] pb-4">
                <User className="w-4 h-4 text-[#C5A059]" />
                <span>Rédigé par <strong className="text-[#2D1C13]">{selectedArticle.author}</strong></span>
                <span>— {selectedArticle.date}</span>
              </div>
            </div>

            {/* Main Image */}
            <div className="rounded-2xl overflow-hidden aspect-[16/9] mb-8 bg-[#FAF7F2]">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Paragraphs Content */}
            <div className="space-y-4 text-xs sm:text-sm text-[#2D1C13]/85 leading-relaxed font-normal">
              {selectedArticle.content.map((paragraph, idx) => (
                <p key={idx} className="p-3 bg-[#FAF7F2] rounded-xl border border-[#EAE2D5]/60">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Tags Footer */}
            <div className="pt-6 mt-8 border-t border-[#EAE2D5] flex flex-wrap gap-2">
              <span className="text-xs font-bold text-[#2D1C13] uppercase mr-2">Mots clés :</span>
              {selectedArticle.tags.map((tag, i) => (
                <span key={i} className="px-3 py-1 bg-[#F9ECEC] border border-[#E8C4C4] rounded-full text-xs font-semibold text-[#2D1C13]">
                  #{tag}
                </span>
              ))}
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
