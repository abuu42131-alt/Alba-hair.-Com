import React, { useState } from 'react';
import { Instagram, MessageCircle, Mail, Heart, Sparkles, Send, ShieldCheck, Check } from 'lucide-react';

interface FooterProps {
  onOpenDiagnostic: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenDiagnostic }) => {
  const [creatorName, setCreatorName] = useState('Studio Design & Web');
  const [isEditingCreator, setIsEditingCreator] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSuccess(true);
      setNewsletterEmail('');
    }
  };

  const whatsappNumber = "33600000000";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Bonjour ALBA HAIR, je vous contacte depuis votre site internet.")}`;

  return (
    <footer className="bg-[#2D1C13] text-[#FAF7F2] pt-20 pb-10 border-t-2 border-[#C5A059]/40 relative overflow-hidden">
      
      {/* Decorative ambient background light */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Newsletter Row */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#3D2619] to-[#2D1C13] border border-[#C5A059]/30 shadow-2xl mb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C5A059] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> Club Privé ALBA
            </span>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-white">
              Recevez nos conseils secrets & -10% offerts
            </h3>
            <p className="text-xs sm:text-sm text-[#FAF7F2]/75">
              Inscrivez-vous à la newsletter pour recevoir nos rituels capillaires exclusifs et le code promo <strong className="text-[#C5A059]">ALBA10</strong>.
            </p>
          </div>

          <div className="lg:col-span-5">
            {newsletterSuccess ? (
              <div className="p-3.5 bg-emerald-900/50 border border-emerald-500 rounded-2xl text-xs text-emerald-200 flex items-center gap-2">
                <Check className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Merci ! Votre inscription est validée avec succès.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Votre adresse email..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-full bg-white/10 border border-[#EAE2D5]/30 text-xs text-white placeholder-gray-400 focus:outline-none focus:border-[#C5A059]"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full btn-gold text-xs font-bold uppercase shrink-0"
                >
                  S'inscrire
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Main Footer Navigation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-[#FAF7F2]/10">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#accueil" className="inline-block">
              <span className="font-serif-luxury text-3xl font-bold tracking-[0.2em] text-white uppercase block">
                ALBA HAIR
              </span>
              <span className="text-[10px] tracking-[0.35em] text-[#C5A059] uppercase font-semibold block -mt-1">
                PARIS • SOINS CAPILLAIRES
              </span>
            </a>

            <p className="text-xs text-[#FAF7F2]/70 leading-relaxed max-w-sm">
              Maison de cosmétique capillaire naturelle d'exception. Révélez la force, la brillance et l'éclat de vos cheveux grâce à nos formules botaniques pures.
            </p>

            <div className="flex space-x-3 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#25D366] text-white flex items-center justify-center transition-colors"
                title="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C5A059] text-white flex items-center justify-center transition-colors"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="mailto:contact@albahair.com"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C5A059] text-white flex items-center justify-center transition-colors"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-serif-luxury text-base font-bold text-[#C5A059] uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-[#FAF7F2]/80">
              <li><a href="#accueil" className="hover:text-[#C5A059] transition-colors">Accueil</a></li>
              <li><a href="#produits" className="hover:text-[#C5A059] transition-colors">Boutique & Produits</a></li>
              <li><a href="#apropos" className="hover:text-[#C5A059] transition-colors">Notre Histoire</a></li>
              <li><a href="#avant-apres" className="hover:text-[#C5A059] transition-colors">Avant / Après</a></li>
              <li><a href="#avis" className="hover:text-[#C5A059] transition-colors">Avis Clientes</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-3">
            <h4 className="font-serif-luxury text-base font-bold text-[#C5A059] uppercase tracking-wider">
              Nos Gammes
            </h4>
            <ul className="space-y-2 text-xs text-[#FAF7F2]/80">
              <li><a href="#produits" className="hover:text-[#C5A059] transition-colors">Huiles Capillaires</a></li>
              <li><a href="#produits" className="hover:text-[#C5A059] transition-colors">Masques Cheveux</a></li>
              <li><a href="#produits" className="hover:text-[#C5A059] transition-colors">Shampoings Doux</a></li>
              <li><a href="#produits" className="hover:text-[#C5A059] transition-colors">Sérums Anti-Chute</a></li>
              <li><a href="#produits" className="hover:text-[#C5A059] transition-colors">Cheveux Naturels</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-3">
            <h4 className="font-serif-luxury text-base font-bold text-[#C5A059] uppercase tracking-wider">
              Assistance
            </h4>
            <ul className="space-y-2 text-xs text-[#FAF7F2]/80">
              <li><button onClick={onOpenDiagnostic} className="hover:text-[#C5A059] transition-colors text-left">Diagnostic Capillaire</button></li>
              <li><a href="#contact" className="hover:text-[#C5A059] transition-colors">Contactez-nous</a></li>
              <li><a href="#contact" className="hover:text-[#C5A059] transition-colors">Livraison & Retours</a></li>
              <li><a href="#contact" className="hover:text-[#C5A059] transition-colors">FAQ & Conseils</a></li>
              <li><span className="text-xs font-semibold text-[#25D366]">WhatsApp 7j/7</span></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar & Creator Attribution Requirement */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF7F2]/60">
          
          <div>
            © {new Date().getFullYear()} ALBA HAIR. Tous droits réservés. Cosmétique naturelle de luxe.
          </div>

          {/* Creator Name Attribution as requested in Prompt */}
          <div className="flex items-center space-x-1.5 text-xs text-[#FAF7F2]/80">
            <span>Créé avec élégance par</span>
            {isEditingCreator ? (
              <input
                type="text"
                value={creatorName}
                onChange={(e) => setCreatorName(e.target.value)}
                onBlur={() => setIsEditingCreator(false)}
                onKeyDown={(e) => e.key === 'Enter' && setIsEditingCreator(false)}
                autoFocus
                className="bg-white/20 text-white px-2 py-0.5 rounded text-xs focus:outline-none border border-[#C5A059]"
              />
            ) : (
              <span
                onClick={() => setIsEditingCreator(true)}
                className="font-bold text-[#C5A059] hover:underline cursor-pointer flex items-center gap-1"
                title="Cliquer pour modifier le nom du créateur"
              >
                {creatorName}
              </span>
            )}
          </div>

        </div>

      </div>
    </footer>
  );
};
