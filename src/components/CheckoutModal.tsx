import React, { useState } from 'react';
import { CartItem, OrderFormData } from '../types';
import { X, CheckCircle, ShieldCheck, CreditCard, MessageCircle, Truck, Smartphone, Lock, Sparkles } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  discountPercent: number;
  onClearCart: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  discountPercent,
  onClearCart,
}) => {
  const [formData, setFormData] = useState<OrderFormData>({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    paymentMethod: 'card',
    notes: ''
  });

  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [orderId, setOrderId] = useState('');

  if (!isOpen) return null;

  const subtotalFcfa = cartItems.reduce((sum, item) => sum + item.product.priceFcfa * item.quantity, 0);
  const discountAmountFcfa = (subtotalFcfa * discountPercent) / 100;
  const shippingFeeFcfa = subtotalFcfa >= 30000 ? 0 : 1500;
  const finalTotalFcfa = subtotalFcfa - discountAmountFcfa + shippingFeeFcfa;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone || !formData.address || !formData.city) return;

    const generatedId = `ALBA-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generatedId);

    if (formData.paymentMethod === 'whatsapp' || formData.paymentMethod === 'mobile_money') {
      const whatsappNumber = "33600000000";
      const itemsList = cartItems.map(i => `${i.quantity}x ${i.product.name}`).join(', ');
      const msg = encodeURIComponent(
        `Bonjour ALBA HAIR ! Je passe la commande N°${generatedId}:%0A- Produits: ${itemsList}%0A- Nom: ${formData.fullName}%0A- Téléphone: ${formData.phone}%0A- Adresse: ${formData.address}, ${formData.city}%0A- Mode de règlement: ${formData.paymentMethod}%0A- Total: ${finalTotalFcfa.toLocaleString('fr-FR')} FCFA`
      );
      window.open(`https://wa.me/${whatsappNumber}?text=${msg}`, '_blank');
    }

    setOrderConfirmed(true);
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 border border-[#EAE2D5] shadow-2xl relative">
        
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#2D1C13]/60 hover:text-[#2D1C13]"
        >
          <X className="w-5 h-5" />
        </button>

        {!orderConfirmed ? (
          <div>
            {/* Header */}
            <div className="text-center mb-6 space-y-1">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C5A059] block">
                Paiement Sécurisé
              </span>
              <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#2D1C13]">
                Validation de votre Commande
              </h2>
            </div>

            <form onSubmit={handleSubmitOrder} className="space-y-6">
              
              {/* Delivery Information */}
              <div className="space-y-3 bg-[#FAF7F2] p-4 rounded-2xl border border-[#EAE2D5]">
                <h4 className="text-xs font-bold uppercase text-[#2D1C13] flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-[#C5A059]" />
                  1. Informations de Livraison
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[#2D1C13] mb-1">
                      Nom & Prénom *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Ex: Sarah Martin"
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#EAE2D5] text-xs focus:border-[#C5A059] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#2D1C13] mb-1">
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+33 6 12 34 56 78"
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#EAE2D5] text-xs focus:border-[#C5A059] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-bold text-[#2D1C13] mb-1">
                      Adresse de livraison *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      placeholder="Rue, numéro, appartement"
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#EAE2D5] text-xs focus:border-[#C5A059] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#2D1C13] mb-1">
                      Ville *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="Ville"
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#EAE2D5] text-xs focus:border-[#C5A059] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Methods Options */}
              <div className="space-y-3 bg-[#FAF7F2] p-4 rounded-2xl border border-[#EAE2D5]">
                <h4 className="text-xs font-bold uppercase text-[#2D1C13] flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-[#C5A059]" />
                  2. Mode de Règlement
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  
                  {/* Card */}
                  <label
                    onClick={() => setFormData({ ...formData, paymentMethod: 'card' })}
                    className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center gap-3 ${
                      formData.paymentMethod === 'card'
                        ? 'bg-white border-[#C5A059] shadow-xs'
                        : 'bg-white/60 border-[#EAE2D5]'
                    }`}
                  >
                    <CreditCard className="w-5 h-5 text-[#C5A059]" />
                    <div className="text-xs">
                      <span className="font-bold block text-[#2D1C13]">Carte Bancaire</span>
                      <span className="text-[10px] text-gray-500">Visa, Mastercard</span>
                    </div>
                  </label>

                  {/* WhatsApp Direct */}
                  <label
                    onClick={() => setFormData({ ...formData, paymentMethod: 'whatsapp' })}
                    className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center gap-3 ${
                      formData.paymentMethod === 'whatsapp'
                        ? 'bg-white border-[#25D366] shadow-xs'
                        : 'bg-white/60 border-[#EAE2D5]'
                    }`}
                  >
                    <MessageCircle className="w-5 h-5 text-[#25D366]" />
                    <div className="text-xs">
                      <span className="font-bold block text-[#2D1C13]">Commande WhatsApp</span>
                      <span className="text-[10px] text-gray-500">Paiement & suivi direct</span>
                    </div>
                  </label>

                  {/* Cash on Delivery */}
                  <label
                    onClick={() => setFormData({ ...formData, paymentMethod: 'cod' })}
                    className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center gap-3 ${
                      formData.paymentMethod === 'cod'
                        ? 'bg-white border-[#C5A059] shadow-xs'
                        : 'bg-white/60 border-[#EAE2D5]'
                    }`}
                  >
                    <Truck className="w-5 h-5 text-[#2D1C13]" />
                    <div className="text-xs">
                      <span className="font-bold block text-[#2D1C13]">Paiement à la livraison</span>
                      <span className="text-[10px] text-gray-500">Règlement à la réception</span>
                    </div>
                  </label>

                  {/* Mobile Money */}
                  <label
                    onClick={() => setFormData({ ...formData, paymentMethod: 'mobile_money' })}
                    className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center gap-3 ${
                      formData.paymentMethod === 'mobile_money'
                        ? 'bg-white border-[#C5A059] shadow-xs'
                        : 'bg-white/60 border-[#EAE2D5]'
                    }`}
                  >
                    <Smartphone className="w-5 h-5 text-[#C5A059]" />
                    <div className="text-xs">
                      <span className="font-bold block text-[#2D1C13]">Mobile Money</span>
                      <span className="text-[10px] text-gray-500">Orange / Wave / MTN</span>
                    </div>
                  </label>

                </div>
              </div>

              {/* Order Summary Summary Box */}
              <div className="p-4 bg-[#F5EFE6] rounded-2xl space-y-1.5 text-xs text-[#2D1C13]">
                <div className="flex justify-between">
                  <span>Produits ({cartItems.length})</span>
                  <span>{subtotalFcfa.toLocaleString('fr-FR')} FCFA</span>
                </div>
                {discountAmountFcfa > 0 && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>Remise</span>
                    <span>-{discountAmountFcfa.toLocaleString('fr-FR')} FCFA</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Frais d'expédition</span>
                  <span>{shippingFeeFcfa === 0 ? 'Offerts' : `${shippingFeeFcfa.toLocaleString('fr-FR')} FCFA`}</span>
                </div>
                <div className="flex justify-between text-base font-bold font-serif-luxury text-[#2D1C13] pt-2 border-t border-[#EAE2D5]">
                  <span>Montant Total</span>
                  <span className="text-[#C5A059]">{finalTotalFcfa.toLocaleString('fr-FR')} FCFA</span>
                </div>
              </div>

              {/* Confirm Order CTA */}
              <button
                type="submit"
                className="w-full py-4 rounded-xl btn-gold text-xs font-bold uppercase tracking-wider shadow-lg flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Confirmer et Payer ({finalTotalFcfa.toLocaleString('fr-FR')} FCFA)</span>
              </button>
            </form>
          </div>
        ) : (
          /* Confirmation State */
          <div className="text-center space-y-6 py-6 animate-fadeIn">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#1E7E34] flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle className="w-8 h-8" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase text-[#C5A059] tracking-widest block mb-1">
                Commande Confirmée !
              </span>
              <h2 className="font-serif-luxury text-3xl font-bold text-[#2D1C13]">
                Merci pour votre confiance, {formData.fullName}
              </h2>
              <p className="text-xs text-[#2D1C13]/70 mt-2 max-w-sm mx-auto">
                Votre numéro de commande est <strong className="text-[#2D1C13]">{orderId}</strong>. Notre équipe prépare vos produits capillaires avec le plus grand soin.
              </p>
            </div>

            <div className="p-4 bg-[#FAF7F2] rounded-2xl border border-[#EAE2D5] text-xs space-y-2 text-left max-w-md mx-auto">
              <div className="flex justify-between border-b border-[#EAE2D5] pb-2">
                <span className="text-gray-500">Adresse de livraison :</span>
                <span className="font-semibold text-[#2D1C13]">{formData.address}, {formData.city}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Statut :</span>
                <span className="font-bold text-[#1E7E34]">En cours de préparation</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="px-8 py-3 rounded-full btn-gold text-xs font-bold uppercase shadow-md"
            >
              Retourner à la boutique
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
