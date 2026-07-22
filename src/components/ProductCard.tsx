import React from 'react';
import { Star, ShoppingBag, MessageCircle, Eye, Sparkles } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onQuickView,
}) => {
  const whatsappNumber = "33600000000";
  const whatsappMessage = encodeURIComponent(
    `Bonjour ALBA HAIR ! Je souhaite commander le produit "${product.name}" au prix de ${product.priceFcfa.toLocaleString('fr-FR')} FCFA. Est-il disponible ?`
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-[#EAE2D5] hover:border-[#C5A059] transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col justify-between relative">
      
      {/* Top Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
        {product.isBestseller && (
          <span className="bg-[#2D1C13] text-[#FAF7F2] text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-full uppercase flex items-center gap-1 shadow-md">
            <Sparkles className="w-3 h-3 text-[#C5A059]" /> Bestseller
          </span>
        )}
        {product.isNew && (
          <span className="bg-[#C5A059] text-white text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-full uppercase shadow-md">
            Nouveauté
          </span>
        )}
        {product.originalPrice && (
          <span className="bg-[#D99B9B] text-white text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-full uppercase">
            PROMO
          </span>
        )}
      </div>

      {/* Quick View Floating Button */}
      <button
        onClick={() => onQuickView(product)}
        className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/90 text-[#2D1C13] hover:bg-[#2D1C13] hover:text-white transition-all shadow-md flex items-center justify-center opacity-90 sm:opacity-0 group-hover:opacity-100"
        title="Aperçu rapide"
      >
        <Eye className="w-4 h-4" />
      </button>

      {/* Image Container */}
      <div
        onClick={() => onQuickView(product)}
        className="relative aspect-square overflow-hidden bg-[#FAF7F2] cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-10 transition-opacity" />
      </div>

      {/* Product Information Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Category & Volume */}
          <div className="flex items-center justify-between text-xs text-[#2D1C13]/60 font-medium mb-1.5">
            <span className="uppercase tracking-wider">{product.category}</span>
            <span className="bg-[#F5EFE6] px-2 py-0.5 rounded text-[11px] font-semibold text-[#2D1C13]/80">{product.volume}</span>
          </div>

          {/* Product Name */}
          <h3
            onClick={() => onQuickView(product)}
            className="font-serif-luxury text-xl font-bold text-[#2D1C13] hover:text-[#C5A059] transition-colors cursor-pointer line-clamp-2 leading-snug mb-2"
          >
            {product.name}
          </h3>

          {/* Ratings */}
          <div className="flex items-center space-x-1 mb-2.5">
            <div className="flex text-[#C5A059]">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < Math.floor(product.rating) ? 'fill-[#C5A059]' : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs font-bold text-[#2D1C13] ml-1">{product.rating}</span>
            <span className="text-[11px] text-[#2D1C13]/50">({product.reviewsCount})</span>
          </div>

          {/* Description */}
          <p className="text-xs text-[#2D1C13]/70 line-clamp-2 mb-4 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Price & Action Buttons */}
        <div>
          {/* Price Row */}
          <div className="flex flex-col mb-4">
            <div className="flex items-baseline gap-2">
              <span className="font-serif-luxury text-2xl font-bold text-[#2D1C13]">
                {product.priceFcfa.toLocaleString('fr-FR')} FCFA
              </span>
              {product.originalPriceFcfa && (
                <span className="text-sm text-[#2D1C13]/40 line-through">
                  {product.originalPriceFcfa.toLocaleString('fr-FR')} FCFA
                </span>
              )}
            </div>
            {product.priceEur && (
              <span className="text-[11px] text-[#2D1C13]/50 font-medium">
                Soit approx. {product.priceEur.toFixed(2)} €
              </span>
            )}
          </div>

          {/* Action Buttons Grid */}
          <div className="grid grid-cols-1 gap-2">
            {/* Buy Now / Add to Cart */}
            <button
              onClick={() => onAddToCart(product)}
              className="w-full py-2.5 px-4 rounded-xl btn-gold text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Acheter maintenant</span>
            </button>

            {/* Direct WhatsApp Order */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2 px-4 rounded-xl bg-[#25D366]/10 hover:bg-[#25D366] text-[#1E7E34] hover:text-white border border-[#25D366]/30 transition-all text-xs font-semibold flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Commander via WhatsApp</span>
            </a>
          </div>
        </div>

      </div>

    </div>
  );
};
