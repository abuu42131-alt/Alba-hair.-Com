import React, { useState } from 'react';
import { X, Star, ShoppingBag, MessageCircle, CheckCircle, ShieldCheck, Sparkles, Heart } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'benefits' | 'ingredients' | 'usage'>('benefits');

  if (!product) return null;

  const whatsappNumber = "33600000000";
  const whatsappMessage = encodeURIComponent(
    `Bonjour ALBA HAIR, je souhaite commander ${quantity}x "${product.name}" au tarif total de ${(product.priceFcfa * quantity).toLocaleString('fr-FR')} FCFA. Pouvez-vous prendre ma commande ?`
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div
        className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#EAE2D5] relative animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#FAF7F2] text-[#2D1C13] hover:bg-[#2D1C13] hover:text-white transition-colors"
          aria-label="Fermer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 sm:p-8">
          
          {/* Left Column: Product Image */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#FAF7F2] border border-[#EAE2D5]">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              {product.isBestseller && (
                <span className="absolute top-3 left-3 bg-[#2D1C13] text-[#FAF7F2] text-[10px] font-bold px-3 py-1 rounded-full uppercase flex items-center gap-1 shadow-md">
                  <Sparkles className="w-3 h-3 text-[#C5A059]" /> Bestseller
                </span>
              )}
            </div>

            {/* Volume & Guarantee Badges */}
            <div className="grid grid-cols-2 gap-3 text-xs font-medium text-[#2D1C13]/80">
              <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#EAE2D5] text-center">
                <span className="text-gray-500 block text-[10px] uppercase">Contenance</span>
                <span className="font-bold text-[#2D1C13]">{product.volume}</span>
              </div>
              <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#EAE2D5] text-center">
                <span className="text-gray-500 block text-[10px] uppercase">Origine</span>
                <span className="font-bold text-[#2D1C13]">100% Naturel</span>
              </div>
            </div>
          </div>

          {/* Right Column: Details & Actions */}
          <div className="flex flex-col justify-between space-y-6">
            <div>
              {/* Category */}
              <span className="text-xs font-semibold uppercase tracking-wider text-[#C5A059] block mb-1">
                {product.category}
              </span>

              {/* Title */}
              <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#2D1C13] leading-snug mb-2">
                {product.name}
              </h2>

              {/* Rating */}
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex text-[#C5A059]">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating) ? 'fill-[#C5A059]' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm font-bold text-[#2D1C13]">{product.rating}</span>
                <span className="text-xs text-[#2D1C13]/50">({product.reviewsCount} avis vérifiés)</span>
              </div>

              {/* Price */}
              <div className="flex flex-col mb-4 p-3.5 bg-[#F5EFE6]/80 rounded-2xl border border-[#EAE2D5]">
                <div className="flex items-baseline gap-3">
                  <span className="font-serif-luxury text-3xl font-bold text-[#2D1C13]">
                    {(product.priceFcfa * quantity).toLocaleString('fr-FR')} FCFA
                  </span>
                  {product.originalPriceFcfa && (
                    <span className="text-base text-[#2D1C13]/40 line-through">
                      {(product.originalPriceFcfa * quantity).toLocaleString('fr-FR')} FCFA
                    </span>
                  )}
                  <span className="ml-auto text-xs font-semibold text-[#1E7E34] bg-emerald-100 px-2.5 py-1 rounded-full">
                    En Stock ({product.stock} dispo)
                  </span>
                </div>
                {product.priceEur && (
                  <span className="text-xs text-[#2D1C13]/60 font-medium mt-0.5">
                    Soit approx. {(product.priceEur * quantity).toFixed(2)} €
                  </span>
                )}
              </div>

              {/* Long Description */}
              <p className="text-xs sm:text-sm text-[#2D1C13]/80 leading-relaxed mb-6">
                {product.longDescription}
              </p>

              {/* Tabs: Benefits / Ingredients / Usage */}
              <div className="border-b border-[#EAE2D5] flex gap-4 mb-4">
                <button
                  onClick={() => setActiveTab('benefits')}
                  className={`pb-2 text-xs font-semibold transition-colors ${
                    activeTab === 'benefits'
                      ? 'border-b-2 border-[#C5A059] text-[#2D1C13]'
                      : 'text-[#2D1C13]/50 hover:text-[#2D1C13]'
                  }`}
                >
                  Bienfaits
                </button>
                <button
                  onClick={() => setActiveTab('ingredients')}
                  className={`pb-2 text-xs font-semibold transition-colors ${
                    activeTab === 'ingredients'
                      ? 'border-b-2 border-[#C5A059] text-[#2D1C13]'
                      : 'text-[#2D1C13]/50 hover:text-[#2D1C13]'
                  }`}
                >
                  Ingrédients
                </button>
                <button
                  onClick={() => setActiveTab('usage')}
                  className={`pb-2 text-xs font-semibold transition-colors ${
                    activeTab === 'usage'
                      ? 'border-b-2 border-[#C5A059] text-[#2D1C13]'
                      : 'text-[#2D1C13]/50 hover:text-[#2D1C13]'
                  }`}
                >
                  Conseils d'application
                </button>
              </div>

              {/* Tab Content */}
              <div className="min-h-[100px] text-xs text-[#2D1C13]/80 mb-6">
                {activeTab === 'benefits' && (
                  <ul className="space-y-2">
                    {product.benefits.map((b, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {activeTab === 'ingredients' && (
                  <div className="flex flex-wrap gap-2">
                    {product.ingredients.map((ing, idx) => (
                      <span key={idx} className="px-3 py-1 bg-[#FAF7F2] border border-[#EAE2D5] rounded-full text-xs font-medium text-[#2D1C13]">
                        🌿 {ing}
                      </span>
                    ))}
                  </div>
                )}

                {activeTab === 'usage' && (
                  <p className="bg-[#FAF7F2] p-3 rounded-xl border border-[#EAE2D5] italic leading-relaxed">
                    "{product.usage}"
                  </p>
                )}
              </div>
            </div>

            {/* Quantity & Buy Actions */}
            <div className="space-y-3 pt-4 border-t border-[#EAE2D5]">
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold text-[#2D1C13] uppercase">Quantité :</span>
                <div className="flex items-center border border-[#EAE2D5] rounded-full bg-[#FAF7F2]">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 flex items-center justify-center font-bold text-[#2D1C13] hover:text-[#C5A059]"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-xs font-bold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center font-bold text-[#2D1C13] hover:text-[#C5A059]"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    onAddToCart(product, quantity);
                    onClose();
                  }}
                  className="py-3 px-4 rounded-xl btn-gold text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Ajouter au panier</span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 rounded-xl bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:bg-[#1E7E34] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Commander sur WhatsApp</span>
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
