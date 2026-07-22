import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, Trash2, ShoppingBag, ArrowRight, MessageCircle, Sparkles, Tag, ShieldCheck } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onOpenCheckout: (promoDiscount: number) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onOpenCheckout,
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoError, setPromoError] = useState('');

  if (!isOpen) return null;

  const subtotalFcfa = cartItems.reduce((sum, item) => sum + item.product.priceFcfa * item.quantity, 0);
  const freeShippingThresholdFcfa = 30000;
  const missingForFreeShippingFcfa = Math.max(0, freeShippingThresholdFcfa - subtotalFcfa);
  const shippingProgress = Math.min(100, (subtotalFcfa / freeShippingThresholdFcfa) * 100);

  const discountAmountFcfa = (subtotalFcfa * discountPercent) / 100;
  const finalTotalFcfa = Math.max(0, subtotalFcfa - discountAmountFcfa);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'ALBA10') {
      setDiscountPercent(10);
      setPromoError('');
    } else {
      setPromoError('Code promotionnel invalide (Essayez ALBA10)');
    }
  };

  const whatsappNumber = "33600000000";
  const itemsSummary = cartItems
    .map((item) => `${item.quantity}x ${item.product.name} (${(item.product.priceFcfa * item.quantity).toLocaleString('fr-FR')} FCFA)`)
    .join('%0A- ');

  const whatsappCheckoutUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Bonjour ALBA HAIR ! Je souhaite valider mon panier :%0A- ${itemsSummary}%0A%0ATotal : ${finalTotalFcfa.toLocaleString('fr-FR')} FCFA`
  )}`;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between border-l border-[#EAE2D5] relative animate-slideLeft">
          
          {/* Header */}
          <div className="p-6 border-b border-[#EAE2D5] flex items-center justify-between bg-[#FAF7F2]">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-[#C5A059]" />
              <h2 className="font-serif-luxury text-xl font-bold text-[#2D1C13]">
                Mon Panier ({cartItems.reduce((a, b) => a + b.quantity, 0)})
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-[#2D1C13]/60 hover:text-[#2D1C13] rounded-full hover:bg-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Bar */}
          <div className="p-4 bg-[#F5EFE6] border-b border-[#EAE2D5] text-xs">
            {missingForFreeShippingFcfa > 0 ? (
              <p className="text-[#2D1C13] mb-2 font-medium">
                Plus que <strong className="text-[#C5A059]">{missingForFreeShippingFcfa.toLocaleString('fr-FR')} FCFA</strong> pour la <strong className="text-[#1E7E34]">Livraison OFFERTE !</strong>
              </p>
            ) : (
              <p className="text-[#1E7E34] font-bold mb-2 flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-[#C5A059]" />
                Félicitations ! Vous bénéficiez de la livraison offerte !
              </p>
            )}
            <div className="w-full h-2 bg-white rounded-full overflow-hidden border border-[#EAE2D5]">
              <div
                className="h-full bg-gradient-to-r from-[#D4AF37] to-[#C5A059] transition-all duration-500"
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length > 0 ? (
              cartItems.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex gap-4 p-3 bg-[#FAF7F2] rounded-2xl border border-[#EAE2D5] relative group"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-20 h-20 rounded-xl object-cover border border-[#EAE2D5] shrink-0"
                    referrerPolicy="no-referrer"
                  />

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-serif-luxury text-sm font-bold text-[#2D1C13] leading-snug line-clamp-1">
                        {product.name}
                      </h4>
                      <span className="text-[11px] text-[#2D1C13]/60">{product.volume}</span>
                      <div className="text-xs font-bold text-[#C5A059] mt-0.5">
                        {product.priceFcfa.toLocaleString('fr-FR')} FCFA
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-[#EAE2D5] rounded-lg bg-white text-xs">
                        <button
                          onClick={() => onUpdateQuantity(product.id, Math.max(1, quantity - 1))}
                          className="px-2 py-0.5 font-bold hover:text-[#C5A059]"
                        >
                          -
                        </button>
                        <span className="px-2 font-semibold">{quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(product.id, quantity + 1)}
                          className="px-2 py-0.5 font-bold hover:text-[#C5A059]"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(product.id)}
                        className="text-gray-400 hover:text-red-500 p-1"
                        title="Supprimer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-16 space-y-4">
                <ShoppingBag className="w-16 h-16 text-[#C5A059] mx-auto opacity-40" />
                <h3 className="font-serif-luxury text-xl font-bold text-[#2D1C13]">
                  Votre panier est vide
                </h3>
                <p className="text-xs text-[#2D1C13]/60 max-w-xs mx-auto">
                  Découvrez nos huiles, sérums et masques d'exception pour garnir votre panier.
                </p>
              </div>
            )}
          </div>

          {/* Footer & Checkout Area */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-[#EAE2D5] bg-[#FAF7F2] space-y-4">
              
              {/* Promo Code Form */}
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Code promo (ex: ALBA10)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="w-full pl-8 pr-3 py-2 rounded-xl bg-white border border-[#EAE2D5] text-xs focus:outline-none uppercase"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#2D1C13] text-white text-xs font-bold"
                >
                  Appliquer
                </button>
              </form>
              {promoError && <p className="text-[11px] text-red-500">{promoError}</p>}
              {discountPercent > 0 && (
                <p className="text-[11px] text-emerald-600 font-bold">
                  ✓ Code ALBA10 appliqué (-10%)
                </p>
              )}

              {/* Total Calculation */}
              <div className="space-y-1.5 text-xs text-[#2D1C13]/80 pt-2 border-t border-[#EAE2D5]">
                <div className="flex justify-between">
                  <span>Sous-total</span>
                  <span className="font-semibold">{subtotalFcfa.toLocaleString('fr-FR')} FCFA</span>
                </div>
                {discountAmountFcfa > 0 && (
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>Remise (10%)</span>
                    <span>-{discountAmountFcfa.toLocaleString('fr-FR')} FCFA</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Livraison</span>
                  <span>{missingForFreeShippingFcfa === 0 ? 'Gratuite' : '1 500 FCFA'}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-[#2D1C13] font-serif-luxury pt-2 border-t border-[#EAE2D5]">
                  <span>Total TTC</span>
                  <span className="text-[#C5A059]">{finalTotalFcfa.toLocaleString('fr-FR')} FCFA</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-2">
                <button
                  onClick={() => {
                    onClose();
                    onOpenCheckout(discountPercent);
                  }}
                  className="w-full py-3.5 rounded-xl btn-gold text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md"
                >
                  <span>Valider ma commande</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={whatsappCheckoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded-xl bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm hover:bg-[#1E7E34]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Commander directement sur WhatsApp</span>
                </a>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
