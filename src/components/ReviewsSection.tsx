import React, { useState } from 'react';
import { REVIEWS } from '../data/mockData';
import { Review } from '../types';
import { Star, CheckCircle, PlusCircle, Sparkles, X, MessageSquareQuote } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  const [reviewsList, setReviewsList] = useState<Review[]>(REVIEWS);
  const [modalOpen, setModalOpen] = useState(false);

  // Form State
  const [newAuthor, setNewAuthor] = useState('');
  const [newHairType, setNewHairType] = useState('');
  const [newComment, setNewComment] = useState('');
  const [newRating, setNewRating] = useState(5);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newComment.trim()) return;

    const createdReview: Review = {
      id: `rev-${Date.now()}`,
      author: newAuthor,
      avatar: `https://images.unsplash.com/photo-${1534528741775 + Math.floor(Math.random()*1000)}?auto=format&fit=crop&q=80&w=200`,
      rating: newRating,
      comment: newComment,
      verified: true,
      date: "À l'instant",
      hairType: newHairType || "Tout type de cheveux",
    };

    setReviewsList([createdReview, ...reviewsList]);
    setModalOpen(false);
    setNewAuthor('');
    setNewHairType('');
    setNewComment('');
    setNewRating(5);
  };

  return (
    <section id="avis" className="py-24 bg-[#FAF7F2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F9ECEC] text-[#2D1C13] text-xs font-semibold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Satisfaction Garantis</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2D1C13]">
            Avis & Témoignages de nos Clientes
          </h2>
          <p className="text-sm sm:text-base text-[#2D1C13]/75 leading-relaxed">
            Plus de 2 500 femmes ont fait confiance à ALBA HAIR pour transformer leur routine capillaire. Voici leurs retours authentiques.
          </p>

          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full btn-gold text-xs font-bold uppercase tracking-wider shadow-md hover:scale-105 transition-transform"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Laisser mon avis client</span>
          </button>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviewsList.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-2xl p-6 border border-[#EAE2D5] shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between relative group"
            >
              <MessageSquareQuote className="w-8 h-8 text-[#E8C4C4]/40 absolute top-4 right-4 pointer-events-none" />

              <div>
                {/* Author Info */}
                <div className="flex items-center space-x-3 mb-4">
                  <img
                    src={review.avatar}
                    alt={review.author}
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#C5A059]"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      // Fallback if random avatar fails
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200";
                    }}
                  />
                  <div>
                    <h4 className="font-serif-luxury text-lg font-bold text-[#2D1C13] leading-snug">
                      {review.author}
                    </h4>
                    <span className="text-[11px] text-[#2D1C13]/60 block font-medium">
                      {review.hairType}
                    </span>
                  </div>
                </div>

                {/* Stars Rating */}
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < review.rating ? 'fill-[#C5A059] text-[#C5A059]' : 'text-gray-200'
                      }`}
                    />
                  ))}
                  <span className="text-xs font-bold text-[#2D1C13] ml-1">{review.rating}.0</span>
                </div>

                {/* Comment Text */}
                <p className="text-xs sm:text-sm text-[#2D1C13]/80 leading-relaxed italic mb-4">
                  "{review.comment}"
                </p>
              </div>

              {/* Verified Badge & Date */}
              <div className="pt-3 border-t border-[#EAE2D5] flex items-center justify-between text-[11px] text-[#2D1C13]/60">
                {review.verified && (
                  <span className="flex items-center gap-1 text-[#1E7E34] font-semibold">
                    <CheckCircle className="w-3.5 h-3.5" />
                    Achat vérifié
                  </span>
                )}
                <span>{review.date}</span>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Add Review Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-[#EAE2D5] shadow-2xl relative">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-[#2D1C13]/60 hover:text-[#2D1C13]"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif-luxury text-2xl font-bold text-[#2D1C13] mb-2">
              Votre avis sur ALBA HAIR
            </h3>
            <p className="text-xs text-[#2D1C13]/70 mb-6">
              Partagez votre expérience et aidez d'autres femmes à sublimer leur chevelure.
            </p>

            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-[#2D1C13] mb-1">
                  Votre Prénom & Nom *
                </label>
                <input
                  type="text"
                  required
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  placeholder="Ex: Clara Dupont"
                  className="w-full px-4 py-2.5 rounded-xl border border-[#EAE2D5] text-xs focus:border-[#C5A059] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#2D1C13] mb-1">
                  Votre Type de cheveux
                </label>
                <input
                  type="text"
                  value={newHairType}
                  onChange={(e) => setNewHairType(e.target.value)}
                  placeholder="Ex: Cheveux crépus 4B / Bouclés 3A / Secs"
                  className="w-full px-4 py-2.5 rounded-xl border border-[#EAE2D5] text-xs focus:border-[#C5A059] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#2D1C13] mb-1">
                  Note attribuée
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setNewRating(star)}
                      className="p-1 text-[#C5A059]"
                    >
                      <Star className={`w-6 h-6 ${star <= newRating ? 'fill-[#C5A059]' : 'text-gray-300'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#2D1C13] mb-1">
                  Votre commentaire *
                </label>
                <textarea
                  required
                  rows={4}
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Racontez les résultats obtenus sur vos cheveux..."
                  className="w-full px-4 py-2.5 rounded-xl border border-[#EAE2D5] text-xs focus:border-[#C5A059] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl btn-gold text-xs font-bold uppercase tracking-wider shadow-md"
              >
                Publier mon avis
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
