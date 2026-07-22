import React, { useState } from 'react';
import { Product, ProductCategory, ProductRange } from '../types';
import { PRODUCTS, CATEGORIES, GAMME_RANGES } from '../data/mockData';
import { ProductCard } from './ProductCard';
import { Search, Sparkles, Filter, Heart, UserCheck, Smile, Crown, Gift, Tag, Package } from 'lucide-react';

interface ProductsSectionProps {
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  onAddToCart,
  onQuickView,
}) => {
  const [selectedGamme, setSelectedGamme] = useState<ProductRange>('all');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesGamme = selectedGamme === 'all' || product.targetGamme === selectedGamme;
    const matchesCategory = selectedCategory === 'all' || product.categorySlug === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesGamme && matchesCategory && matchesSearch;
  });

  const getGammeIcon = (rangeId: ProductRange) => {
    switch (rangeId) {
      case 'femme': return <Heart className="w-4 h-4 text-pink-500" />;
      case 'homme': return <UserCheck className="w-4 h-4 text-blue-600" />;
      case 'bebe': return <Smile className="w-4 h-4 text-emerald-500" />;
      case 'accessoires': return <Crown className="w-4 h-4 text-amber-500" />;
      case 'decouverte': return <Gift className="w-4 h-4 text-purple-500" />;
      case 'packs': return <Tag className="w-4 h-4 text-red-500" />;
      case 'coffrets': return <Package className="w-4 h-4 text-[#C5A059]" />;
      default: return <Sparkles className="w-4 h-4 text-[#C5A059]" />;
    }
  };

  return (
    <section id="produits" className="py-20 bg-[#FAF7F2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F9ECEC] text-[#2D1C13] text-xs font-bold tracking-wider uppercase border border-[#C5A059]/30">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Catalogue & Collections Complètes</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2D1C13]">
            Nos Gammes de Produits <span className="text-gradient-gold">ALBA HAIR</span>
          </h2>
          <p className="text-sm sm:text-base text-[#2D1C13]/75 leading-relaxed">
            Trouvez la routine exacte adaptée à chaque besoin : Femme, Homme, Bébé, Accessoires satin, Gammes Découverte & Coffrets Cadeaux.
          </p>
        </div>

        {/* Range Collections Navigation Bar (Requirement 10) */}
        <div className="mb-10 space-y-6">
          
          <div className="bg-white p-3 sm:p-4 rounded-3xl border border-[#EAE2D5] shadow-md">
            <span className="text-[11px] font-bold text-[#C5A059] uppercase tracking-widest block mb-3 px-2">
              • Choisir par Gamme & Collection :
            </span>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
              {GAMME_RANGES.map((gamme) => {
                const isActive = selectedGamme === gamme.id;
                return (
                  <button
                    key={gamme.id}
                    onClick={() => {
                      setSelectedGamme(gamme.id);
                      setSelectedCategory('all');
                    }}
                    className={`p-3 rounded-2xl text-xs font-bold transition-all duration-300 flex flex-col items-center justify-center text-center gap-1.5 border ${
                      isActive
                        ? 'bg-[#2D1C13] text-white border-[#2D1C13] shadow-lg scale-102 ring-2 ring-[#C5A059]'
                        : 'bg-[#FAF7F2] text-[#2D1C13] border-[#EAE2D5] hover:bg-white hover:border-[#C5A059]'
                    }`}
                  >
                    {getGammeIcon(gamme.id)}
                    <span className="leading-tight text-[11px]">{gamme.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Secondary Category Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar scroll-smooth">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.slug as ProductCategory)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 flex items-center gap-2 border ${
                  selectedCategory === cat.slug
                    ? 'bg-[#C5A059] text-white border-[#C5A059] shadow-sm'
                    : 'bg-white text-[#2D1C13]/80 border-[#EAE2D5] hover:border-[#C5A059]'
                }`}
              >
                <span>{cat.name}</span>
              </button>
            ))}
          </div>

          {/* Search Bar Input */}
          <div className="relative max-w-md mx-auto">
            <Search className="w-4 h-4 text-[#2D1C13]/40 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Rechercher (ex: huile, barbe, bébé, masque, coffret...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-[#EAE2D5] focus:border-[#C5A059] focus:outline-none text-xs text-[#2D1C13] shadow-xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[#2D1C13]/50 hover:text-[#2D1C13]"
              >
                Effacer
              </button>
            )}
          </div>

        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-3xl border border-[#EAE2D5] max-w-md mx-auto p-8 shadow-sm">
            <Filter className="w-12 h-12 text-[#C5A059] mx-auto mb-3 opacity-60" />
            <h3 className="font-serif-luxury text-xl font-bold text-[#2D1C13] mb-1">
              Aucun soin trouvé dans cette gamme
            </h3>
            <p className="text-xs text-[#2D1C13]/70 mb-4">
              Ajustez vos filtres ou sélectionnez "Toutes les collections" pour afficher l'ensemble des produits ALBA HAIR.
            </p>
            <button
              onClick={() => {
                setSelectedGamme('all');
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="px-6 py-2.5 rounded-full btn-gold text-xs font-semibold uppercase tracking-wider"
            >
              Voir toutes les gammes
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
