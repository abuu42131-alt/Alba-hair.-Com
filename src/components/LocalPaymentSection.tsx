import React, { useState } from 'react';
import { CreditCard, Smartphone, Truck, ShieldCheck, CheckCircle2, HelpCircle, X, Sparkles, ArrowRight, Wallet } from 'lucide-react';

export const LocalPaymentSection: React.FC = () => {
  const [activeGuideModal, setActiveGuideModal] = useState<'wave' | 'orange' | 'cod' | null>(null);

  return (
    <section id="paiement-local" className="py-20 sm:py-28 bg-[#FAF7F2] relative overflow-hidden border-t border-b border-[#EAE2D5]">
      
      {/* Ambient background glowing circles */}
      <div className="absolute top-10 left-10 w-80 h-80 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#00A8E8]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#C5A059]/30 shadow-sm text-xs font-bold uppercase tracking-widest text-[#C5A059]">
            <Wallet className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Moyens de Paiement Sécurisés</span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2D1C13]">
            Paiement Simple, Rapide & Adapté à <span className="text-gradient-gold">l'Afrique</span>
          </h2>

          <p className="text-sm sm:text-base text-[#2D1C13]/80 leading-relaxed font-light">
            Commandez vos soins en toute sérénité grâce à vos moyens de paiement mobiles locaux préférés ou directement à la livraison.
          </p>
        </div>

        {/* 3 Main Payment Cards Grid (Requirement 11) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          
          {/* 1. Wave Mobile Money */}
          <div className="p-8 rounded-3xl bg-white border-2 border-[#1DC2EC]/30 shadow-xl hover:shadow-2xl transition-all duration-300 relative group flex flex-col justify-between">
            <div>
              <div className="w-16 h-16 rounded-2xl bg-[#1DC2EC] text-white flex items-center justify-center font-bold shadow-lg mb-6 group-hover:scale-105 transition-transform">
                <span className="text-2xl font-black tracking-tighter">wave</span>
              </div>

              <span className="text-[10px] font-bold uppercase tracking-widest text-[#1DC2EC] bg-[#1DC2EC]/10 px-3 py-1 rounded-full inline-block mb-3">
                0% de frais • Instantané
              </span>

              <h3 className="font-serif-luxury text-2xl font-bold text-[#2D1C13] mb-2">
                Paiement Wave
              </h3>

              <p className="text-xs text-[#2D1C13]/75 leading-relaxed mb-6">
                Réglez directement en 1 clic par QR code Wave ou transfert vers notre numéro marchant officiel en toute confidentialité.
              </p>
            </div>

            <button
              onClick={() => setActiveGuideModal('wave')}
              className="w-full py-3 rounded-xl bg-[#1DC2EC]/10 hover:bg-[#1DC2EC] text-[#0D87A8] hover:text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
            >
              <HelpCircle className="w-4 h-4" />
              <span>Comment payer avec Wave ?</span>
            </button>
          </div>

          {/* 2. Orange Money */}
          <div className="p-8 rounded-3xl bg-white border-2 border-[#FF6600]/30 shadow-xl hover:shadow-2xl transition-all duration-300 relative group flex flex-col justify-between">
            <div>
              <div className="w-16 h-16 rounded-2xl bg-[#FF6600] text-white flex items-center justify-center font-bold shadow-lg mb-6 group-hover:scale-105 transition-transform">
                <Smartphone className="w-8 h-8 text-white" />
              </div>

              <span className="text-[10px] font-bold uppercase tracking-widest text-[#FF6600] bg-[#FF6600]/10 px-3 py-1 rounded-full inline-block mb-3">
                Code Marchand & USSD
              </span>

              <h3 className="font-serif-luxury text-2xl font-bold text-[#2D1C13] mb-2">
                Orange Money
              </h3>

              <p className="text-xs text-[#2D1C13]/75 leading-relaxed mb-6">
                Payez rapidement depuis votre téléphone Orange Money Sénégal, Côte d'Ivoire, Mali ou Guinée avec votre code secret.
              </p>
            </div>

            <button
              onClick={() => setActiveGuideModal('orange')}
              className="w-full py-3 rounded-xl bg-[#FF6600]/10 hover:bg-[#FF6600] text-[#D85400] hover:text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
            >
              <HelpCircle className="w-4 h-4" />
              <span>Comment payer avec Orange Money ?</span>
            </button>
          </div>

          {/* 3. Paiement à la livraison */}
          <div className="p-8 rounded-3xl bg-white border-2 border-[#2D1C13]/20 shadow-xl hover:shadow-2xl transition-all duration-300 relative group flex flex-col justify-between">
            <div>
              <div className="w-16 h-16 rounded-2xl bg-[#2D1C13] text-[#C5A059] flex items-center justify-center font-bold shadow-lg mb-6 group-hover:scale-105 transition-transform">
                <Truck className="w-8 h-8" />
              </div>

              <span className="text-[10px] font-bold uppercase tracking-widest text-[#2D1C13] bg-[#2D1C13]/10 px-3 py-1 rounded-full inline-block mb-3">
                100% Sans Risque
              </span>

              <h3 className="font-serif-luxury text-2xl font-bold text-[#2D1C13] mb-2">
                Paiement à la Livraison
              </h3>

              <p className="text-xs text-[#2D1C13]/75 leading-relaxed mb-6">
                Disponible à Dakar, Thiès et grandes villes partenaires. Inspectez votre colis et remettez l'espèce directement au livreur.
              </p>
            </div>

            <button
              onClick={() => setActiveGuideModal('cod')}
              className="w-full py-3 rounded-xl bg-[#2D1C13]/10 hover:bg-[#2D1C13] text-[#2D1C13] hover:text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
            >
              <HelpCircle className="w-4 h-4" />
              <span>Comment ça marche à la livraison ?</span>
            </button>
          </div>

        </div>

        {/* Global Security Guarantee Bar */}
        <div className="p-6 rounded-2xl bg-[#2D1C13] text-[#FAF7F2] border border-[#C5A059]/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center space-x-3">
            <ShieldCheck className="w-6 h-6 text-[#C5A059] shrink-0" />
            <div>
              <span className="font-bold text-white block text-sm">Transactions 100% Protégées & Vérifiées</span>
              <span className="text-[#FAF7F2]/70 text-xs">Un reçu électronique ou ticket est émis immédiatement après confirmation de votre commande.</span>
            </div>
          </div>

          <a
            href="#commande-whatsapp"
            className="btn-gold px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider shrink-0 flex items-center gap-2"
          >
            <span>Passer commande</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>

      {/* "Comment payer ?" Step-by-Step Instructions Modal */}
      {activeGuideModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border-2 border-[#C5A059] shadow-2xl relative space-y-6">
            
            <button
              onClick={() => setActiveGuideModal(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Title according to selected method */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-[#C5A059] text-white flex items-center justify-center font-bold">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif-luxury text-xl font-bold text-[#2D1C13]">
                  {activeGuideModal === 'wave' && "Comment payer avec Wave ?"}
                  {activeGuideModal === 'orange' && "Comment payer avec Orange Money ?"}
                  {activeGuideModal === 'cod' && "Comment payer à la livraison ?"}
                </h3>
                <span className="text-xs text-[#C5A059] font-bold uppercase tracking-wider">
                  Guide pas à pas simple
                </span>
              </div>
            </div>

            {/* Wave Steps */}
            {activeGuideModal === 'wave' && (
              <div className="space-y-4 text-xs text-[#2D1C13]">
                <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#EAE2D5] flex items-start space-x-3">
                  <span className="w-6 h-6 rounded-full bg-[#1DC2EC] text-white font-bold flex items-center justify-center shrink-0">1</span>
                  <p>Validez votre panier ou envoyez votre choix de produit sur WhatsApp au <strong>+221 77 000 00 00</strong>.</p>
                </div>

                <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#EAE2D5] flex items-start space-x-3">
                  <span className="w-6 h-6 rounded-full bg-[#1DC2EC] text-white font-bold flex items-center justify-center shrink-0">2</span>
                  <p>Ouvrez votre application <strong>Wave</strong>, cliquez sur "Payer un marchand" ou scannez le QR Code transmis par notre conseillère.</p>
                </div>

                <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#EAE2D5] flex items-start space-x-3">
                  <span className="w-6 h-6 rounded-full bg-[#1DC2EC] text-white font-bold flex items-center justify-center shrink-0">3</span>
                  <p>Saisissez le montant exact de votre commande et confirmez avec votre code secret. Vous recevrez instantanément votre numéro de suivi de colis.</p>
                </div>
              </div>
            )}

            {/* Orange Money Steps */}
            {activeGuideModal === 'orange' && (
              <div className="space-y-4 text-xs text-[#2D1C13]">
                <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#EAE2D5] flex items-start space-x-3">
                  <span className="w-6 h-6 rounded-full bg-[#FF6600] text-white font-bold flex items-center justify-center shrink-0">1</span>
                  <p>Composez le code court <strong>#144#</strong> ou ouvrez l'application Orange Money sur votre téléphone.</p>
                </div>

                <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#EAE2D5] flex items-start space-x-3">
                  <span className="w-6 h-6 rounded-full bg-[#FF6600] text-white font-bold flex items-center justify-center shrink-0">2</span>
                  <p>Sélectionnez "Paiement Marchand" et tapez le Code Marchand ALBA HAIR : <strong>770000</strong> (ou le numéro communiqué par notre équipe).</p>
                </div>

                <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#EAE2D5] flex items-start space-x-3">
                  <span className="w-6 h-6 rounded-full bg-[#FF6600] text-white font-bold flex items-center justify-center shrink-0">3</span>
                  <p>Entrez votre code secret Orange Money. Un SMS de confirmation est reçu en 3 secondes.</p>
                </div>
              </div>
            )}

            {/* COD Steps */}
            {activeGuideModal === 'cod' && (
              <div className="space-y-4 text-xs text-[#2D1C13]">
                <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#EAE2D5] flex items-start space-x-3">
                  <span className="w-6 h-6 rounded-full bg-[#2D1C13] text-[#C5A059] font-bold flex items-center justify-center shrink-0">1</span>
                  <p>Passez votre commande en ligne ou via WhatsApp en fournissant votre adresse exacte de livraison.</p>
                </div>

                <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#EAE2D5] flex items-start space-x-3">
                  <span className="w-6 h-6 rounded-full bg-[#2D1C13] text-[#C5A059] font-bold flex items-center justify-center shrink-0">2</span>
                  <p>Notre livreur dédié vous contacte par téléphone avant son passage à votre domicile ou bureau.</p>
                </div>

                <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#EAE2D5] flex items-start space-x-3">
                  <span className="w-6 h-6 rounded-full bg-[#2D1C13] text-[#C5A059] font-bold flex items-center justify-center shrink-0">3</span>
                  <p>Vérifiez l'emballage et remettez le montant exact en espèces (Cash) au livreur contre votre reçu.</p>
                </div>
              </div>
            )}

            <button
              onClick={() => setActiveGuideModal(null)}
              className="w-full py-3 rounded-full btn-gold text-xs font-bold uppercase tracking-wider"
            >
              J'ai compris
            </button>

          </div>
        </div>
      )}

    </section>
  );
};
