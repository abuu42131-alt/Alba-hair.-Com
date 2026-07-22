import React, { useState } from 'react';
import { MessageCircle, Instagram, Mail, Send, CheckCircle2, MapPin, ChevronDown, Sparkles } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setFormSubmitted(true);
  };

  const whatsappNumber = "33600000000";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Bonjour ALBA HAIR, j'ai une question concernant mes conseils capillaires.")}`;

  const faqs = [
    {
      q: "Combien de temps faut-il pour voir des résultats ?",
      a: "Dès la première utilisation de l'Élixir Précieux et du Masque Sublime, vous ressentirez une douceur et un démêlage instantané. Pour la repousse et la réduction de la casse, les résultats visibles apparaissent généralement entre 14 et 30 jours."
    },
    {
      q: "Vos produits conviennent-ils aux cheveux colorés ou lissés ?",
      a: "Absolument. Toutes nos formules sont 100% sans sulfates, sans parabènes ni silicones agressifs. Elles protègent la couleur et prolongent l'éclat des lissages sans altérer la kératine."
    },
    {
      q: "Comment puis-je passer commande via WhatsApp ?",
      a: "Il vous suffit de cliquer sur le bouton 'Commander via WhatsApp' présent sur chaque fiche produit ou dans le panier. Notre équipe enregistrera votre commande directement en message privé."
    },
    {
      q: "Quels sont les délais et modes de livraison ?",
      a: "Les commandes sont expédiées sous 24h à 48h. La livraison est offerte en France et à l'international dès 50€ d'achats."
    }
  ];

  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F9ECEC] text-[#2D1C13] text-xs font-semibold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>À Votre Écoute</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2D1C13]">
            Contactez la Maison ALBA HAIR
          </h2>
          <p className="text-sm sm:text-base text-[#2D1C13]/75 leading-relaxed">
            Notre équipe de spécialistes en soins capillaires est disponible pour vous conseiller et vous accompagner dans votre routine beauté.
          </p>
        </div>

        {/* Contact Info Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          
          {/* WhatsApp Card */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/30 hover:border-[#25D366] transition-all flex items-center space-x-4 group shadow-xs hover:shadow-md"
          >
            <div className="w-12 h-12 rounded-xl bg-[#25D366] text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase text-[#1E7E34] block">WhatsApp Officiel</span>
              <span className="font-serif-luxury text-lg font-bold text-[#2D1C13] block">+33 6 00 00 00 00</span>
              <span className="text-[11px] text-[#2D1C13]/60">Réponse rapide 7j/7</span>
            </div>
          </a>

          {/* Instagram Card */}
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 rounded-2xl bg-[#F9ECEC] border border-[#E8C4C4] hover:border-[#C5A059] transition-all flex items-center space-x-4 group shadow-xs hover:shadow-md"
          >
            <div className="w-12 h-12 rounded-xl bg-[#2D1C13] text-[#C5A059] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <Instagram className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase text-[#C5A059] block">Instagram</span>
              <span className="font-serif-luxury text-lg font-bold text-[#2D1C13] block">@albahair.officiel</span>
              <span className="text-[11px] text-[#2D1C13]/60">Tutos & Conseils quotidiens</span>
            </div>
          </a>

          {/* Email Card */}
          <a
            href="mailto:contact@albahair.com"
            className="p-6 rounded-2xl bg-[#FAF7F2] border border-[#EAE2D5] hover:border-[#C5A059] transition-all flex items-center space-x-4 group shadow-xs hover:shadow-md"
          >
            <div className="w-12 h-12 rounded-xl bg-[#C5A059] text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase text-[#C5A059] block">Service Client</span>
              <span className="font-serif-luxury text-lg font-bold text-[#2D1C13] block">contact@albahair.com</span>
              <span className="text-[11px] text-[#2D1C13]/60">Support sous 24h</span>
            </div>
          </a>

        </div>

        {/* Contact Form & FAQ Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Form */}
          <div className="lg:col-span-7 bg-[#FAF7F2] p-8 rounded-3xl border border-[#EAE2D5] shadow-md">
            <h3 className="font-serif-luxury text-2xl font-bold text-[#2D1C13] mb-2">
              Envoyez-nous un message
            </h3>
            <p className="text-xs text-[#2D1C13]/70 mb-6">
              Une question sur le choix de votre masque ou huile ? Écrivez-nous directement.
            </p>

            {formSubmitted ? (
              <div className="p-8 text-center space-y-4 bg-white rounded-2xl border border-emerald-200 animate-fadeIn">
                <CheckCircle2 className="w-12 h-12 text-[#1E7E34] mx-auto" />
                <h4 className="font-serif-luxury text-2xl font-bold text-[#2D1C13]">
                  Message bien reçu !
                </h4>
                <p className="text-xs text-[#2D1C13]/80">
                  Merci {name}. Notre conseillère capillaire va vous répondre à l'adresse <strong>{email}</strong> dans les plus brefs délais.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="px-6 py-2 rounded-full btn-gold text-xs font-bold uppercase"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-[#2D1C13] mb-1">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Votre nom"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#EAE2D5] text-xs focus:border-[#C5A059] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-[#2D1C13] mb-1">
                      Adresse Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nom@exemple.com"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#EAE2D5] text-xs focus:border-[#C5A059] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-[#2D1C13] mb-1">
                    Numéro Téléphone (optionnel)
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+33 6 12 34 56 78"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#EAE2D5] text-xs focus:border-[#C5A059] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-[#2D1C13] mb-1">
                    Votre Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Précisez votre type de cheveux et vos questions..."
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#EAE2D5] text-xs focus:border-[#C5A059] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl btn-gold text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md"
                >
                  <Send className="w-4 h-4" />
                  <span>Envoyer mon message</span>
                </button>
              </form>
            )}
          </div>

          {/* FAQ Accordion */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-serif-luxury text-2xl font-bold text-[#2D1C13] mb-4">
              Foire Aux Questions (FAQ)
            </h3>

            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-[#FAF7F2] rounded-2xl border border-[#EAE2D5] overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full p-4 text-left text-xs font-bold text-[#2D1C13] flex items-center justify-between gap-2"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#C5A059] transition-transform ${
                        openFaq === idx ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {openFaq === idx && (
                    <div className="px-4 pb-4 text-xs text-[#2D1C13]/80 leading-relaxed border-t border-[#EAE2D5]/50 pt-3 animate-fadeIn">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
