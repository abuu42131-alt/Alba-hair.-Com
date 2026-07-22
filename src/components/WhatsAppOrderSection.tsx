import React, { useState } from 'react';
import { MessageCircle, CheckCircle2, ShoppingBag, Send, ShieldCheck, Sparkles, Clock, Truck, CreditCard, Headphones, Edit3 } from 'lucide-react';
import { PRODUCTS } from '../data/mockData';
import { Product } from '../types';

export const WhatsAppOrderSection: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[0]);
  const [customerName, setCustomerName] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('33600000000');
  const [isEditingPhone, setIsEditingPhone] = useState(false);

  // Generate WhatsApp pre-filled message
  const getWhatsAppMsg = () => {
    let msg = `Bonjour ALBA HAIR, je souhaite commander le produit suivant :\n`;
    msg += `• Produit : ${selectedProduct.name} (${selectedProduct.priceFcfa.toLocaleString('fr-FR')} FCFA)\n`;
    if (customerName.trim()) {
      msg += `• Nom de la cliente : ${customerName.trim()}\n`;
    }
    msg += `Merci de me confirmer la disponibilité et les modalités de paiement/livraison.`;
    return encodeURIComponent(msg);
  };

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${getWhatsAppMsg()}`;

  return (
    <section id="commande-whatsapp" className="py-20 sm:py-28 bg-[#FAF2EB] relative overflow-hidden">
      
      {/* Background aesthetic decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#E8C4C4]/25 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Section Banner Box */}
        <div className="p-8 sm:p-12 lg:p-16 rounded-3xl sm:rounded-[3rem] bg-gradient-to-br from-white via-[#FAF7F2] to-[#F4EBE1] border-2 border-[#C5A059]/30 shadow-2xl space-y-12">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#25D366]/10 text-[#1E7E34] border border-[#25D366]/30 font-bold text-xs uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-[#25D366] animate-ping" />
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>Commande Instantanée</span>
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2D1C13] leading-tight">
              Commandez vos soins <span className="text-gradient-gold">ALBA HAIR</span> en 30 secondes
            </h2>

            <p className="text-sm sm:text-base text-[#2D1C13]/80 font-light leading-relaxed">
              Choisissez votre produit, envoyez votre demande sur WhatsApp et recevez votre commande rapidement.
            </p>
          </div>

          {/* 3-Steps Visual Process */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 relative">
            
            {/* Step 1 */}
            <div className="p-6 rounded-2xl bg-white border border-[#EAE2D5] shadow-sm hover:shadow-md transition-shadow space-y-4 relative group">
              <div className="w-12 h-12 rounded-2xl bg-[#FAF7F2] border border-[#C5A059] text-[#C5A059] font-bold text-lg flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                1
              </div>
              <h3 className="font-serif-luxury text-lg font-bold text-[#2D1C13]">
                Choisissez votre produit
              </h3>
              <p className="text-xs text-[#2D1C13]/70 leading-relaxed">
                Sélectionnez votre huile, masque, shampoing ou sérum capillaire ALBA HAIR préféré ci-dessous.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-6 rounded-2xl bg-white border border-[#25D366]/40 shadow-sm hover:shadow-md transition-shadow space-y-4 relative group">
              <div className="w-12 h-12 rounded-2xl bg-[#25D366] text-white font-bold text-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <MessageCircle className="w-6 h-6" />
              </div>
              <h3 className="font-serif-luxury text-lg font-bold text-[#2D1C13]">
                Cliquez sur WhatsApp
              </h3>
              <p className="text-xs text-[#2D1C13]/70 leading-relaxed">
                Une conversation WhatsApp s’ouvre avec votre message pré-rempli prêt à être envoyé.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-6 rounded-2xl bg-white border border-[#EAE2D5] shadow-sm hover:shadow-md transition-shadow space-y-4 relative group">
              <div className="w-12 h-12 rounded-2xl bg-[#FAF7F2] border border-[#C5A059] text-[#C5A059] font-bold text-lg flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                <CheckCircle2 className="w-6 h-6 text-[#C5A059]" />
              </div>
              <h3 className="font-serif-luxury text-lg font-bold text-[#2D1C13]">
                Recevez votre commande
              </h3>
              <p className="text-xs text-[#2D1C13]/70 leading-relaxed">
                Notre conseillère valide la commande en direct et organise votre livraison express avec soin.
              </p>
            </div>

          </div>

          {/* Interactive Product Selector & Order Widget */}
          <div className="p-6 sm:p-10 rounded-3xl bg-[#2D1C13] text-white shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#C5A059]/40">
            
            {/* Left: Product Selection */}
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C5A059] flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> Sélection de votre produit
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PRODUCTS.map((prod) => (
                  <button
                    key={prod.id}
                    onClick={() => setSelectedProduct(prod)}
                    className={`p-3.5 rounded-2xl border text-left transition-all duration-300 flex items-center space-x-3 ${
                      selectedProduct.id === prod.id
                        ? 'bg-white text-[#2D1C13] border-[#C5A059] shadow-lg ring-2 ring-[#C5A059]'
                        : 'bg-white/10 text-white border-white/10 hover:bg-white/20'
                    }`}
                  >
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="w-12 h-12 rounded-xl object-cover shrink-0 border border-black/10"
                    />
                    <div className="min-w-0 flex-1">
                      <h4 className="text-xs font-bold truncate">
                        {prod.name}
                      </h4>
                      <p className={`text-[11px] font-bold ${selectedProduct.id === prod.id ? 'text-[#C5A059]' : 'text-[#C5A059]'}`}>
                        {prod.priceFcfa.toLocaleString('fr-FR')} FCFA
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              {/* Optional Name Input */}
              <div className="pt-2">
                <label className="block text-[11px] text-[#FAF7F2]/70 font-semibold mb-1">
                  Votre Prénom & Nom (Optionnel) :
                </label>
                <input
                  type="text"
                  placeholder="Ex: Sarah Martin"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-xs text-white placeholder-gray-400 focus:outline-none focus:border-[#C5A059]"
                />
              </div>
            </div>

            {/* Right: Message Preview & Action CTA */}
            <div className="lg:col-span-5 bg-white/10 p-6 rounded-2xl border border-white/15 space-y-5 flex flex-col justify-between h-full">
              
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-gray-300 border-b border-white/10 pb-2">
                  <span className="flex items-center gap-1.5 font-bold text-emerald-400">
                    <MessageCircle className="w-4 h-4 fill-emerald-400 text-transparent" /> Aperçu du message WhatsApp
                  </span>
                  
                  {/* Phone Config Trigger */}
                  <button
                    onClick={() => setIsEditingPhone(!isEditingPhone)}
                    className="text-[10px] text-[#C5A059] hover:underline flex items-center gap-1"
                    title="Changer le numéro WhatsApp destinataire"
                  >
                    <Edit3 className="w-3 h-3" />
                    <span>N° : +{whatsappNumber}</span>
                  </button>
                </div>

                {isEditingPhone && (
                  <div className="p-2.5 bg-black/40 rounded-xl space-y-1 text-xs">
                    <span className="text-[10px] text-gray-300">Numéro WhatsApp commercial :</span>
                    <input
                      type="text"
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
                      onBlur={() => setIsEditingPhone(false)}
                      className="w-full px-2 py-1 rounded bg-white/20 text-white text-xs border border-[#C5A059] focus:outline-none"
                    />
                  </div>
                )}

                <div className="p-3.5 bg-emerald-950/60 rounded-xl text-emerald-100 text-xs font-mono leading-relaxed border border-emerald-500/30 whitespace-pre-line italic">
                  "{decodeURIComponent(getWhatsAppMsg())}"
                </div>
              </div>

              {/* Big WhatsApp CTA Button with Pulse */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative group w-full py-4 rounded-2xl bg-[#25D366] text-white font-bold text-center flex items-center justify-center space-x-3 shadow-xl hover:bg-[#1E7E34] hover:scale-102 transition-all duration-300 uppercase tracking-wider text-xs sm:text-sm"
              >
                <MessageCircle className="w-6 h-6 fill-white text-[#25D366]" />
                <span>Commander sur WhatsApp</span>
                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                
                {/* Pulsating Ring */}
                <span className="absolute -inset-1 rounded-2xl bg-[#25D366] opacity-30 animate-ping pointer-events-none" />
              </a>

            </div>

          </div>

          {/* Trust Guarantees Bar */}
          <div className="pt-4 border-t border-[#EAE2D5] grid grid-cols-1 sm:grid-cols-3 gap-6 text-center text-[#2D1C13]">
            
            <div className="flex items-center justify-center space-x-3 p-3 rounded-2xl bg-white/80 border border-[#EAE2D5]">
              <Truck className="w-5 h-5 text-[#C5A059]" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Livraison Rapide (24-48h)
              </span>
            </div>

            <div className="flex items-center justify-center space-x-3 p-3 rounded-2xl bg-white/80 border border-[#EAE2D5]">
              <CreditCard className="w-5 h-5 text-[#C5A059]" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Paiement Simple & Sécurisé
              </span>
            </div>

            <div className="flex items-center justify-center space-x-3 p-3 rounded-2xl bg-white/80 border border-[#EAE2D5]">
              <Headphones className="w-5 h-5 text-[#C5A059]" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Service Client Disponible 7j/7
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
