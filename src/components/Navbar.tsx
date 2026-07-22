import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Sparkles, MessageCircle, Search } from 'lucide-react';
import { CartItem } from '../types';

interface NavbarProps {
  cartItems: CartItem[];
  onOpenCart: () => void;
  onOpenDiagnostic: () => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartItems,
  onOpenCart,
  onOpenDiagnostic,
  activeSection,
  setActiveSection,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', href: '#accueil', id: 'accueil' },
    { name: 'Présentation Vidéo', href: '#video-presentation', id: 'video-presentation' },
    { name: 'Commande Express', href: '#commande-whatsapp', id: 'commande-whatsapp' },
    { name: 'Boutique', href: '#produits', id: 'produits' },
    { name: 'Paiement Local', href: '#paiement-local', id: 'paiement-local' },
    { name: 'Livraison Monde', href: '#livraison-internationale', id: 'livraison-internationale' },
    { name: 'Notre Boutique', href: '#notre-boutique', id: 'notre-boutique' },
    { name: 'À Propos', href: '#apropos', id: 'apropos' },
    { name: 'Avis', href: '#avis', id: 'avis' },
  ];

  const handleNavClick = (id: string, href: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const whatsappNumber = "33600000000";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Bonjour ALBA HAIR, je souhaite avoir des conseils sur vos produits capillaires.")}`;

  return (
    <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300">
      {/* Announcement Bar */}
      <div className="bg-[#2D1C13] text-[#FAF7F2] text-xs py-2 px-4 text-center font-medium tracking-wider flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-[#C5A059] animate-pulse" />
        <span>LIVRAISON OFFERTE DÈS 50€ | -10% SUR VOTRE PREMIÈRE COMMANDE AVEC CODE <strong className="text-[#C5A059]">ALBA10</strong></span>
        <Sparkles className="w-3.5 h-3.5 text-[#C5A059] animate-pulse hidden sm:inline" />
      </div>

      {/* Main Navbar */}
      <nav
        className={`transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FAF7F2]/95 backdrop-blur-md shadow-sm border-b border-[#EAE2D5] py-3'
            : 'bg-[#FAF7F2]/80 backdrop-blur-sm py-4 border-b border-[#EAE2D5]/50'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Mobile Menu Button */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#2D1C13] hover:text-[#C5A059] transition-colors"
            aria-label="Ouvrir le menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Logo */}
          <a
            href="#accueil"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('accueil', '#accueil');
            }}
            className="flex flex-col items-center group cursor-pointer"
          >
            <span className="font-serif-luxury text-2xl sm:text-3xl font-bold tracking-[0.2em] text-[#2D1C13] group-hover:text-[#C5A059] transition-colors uppercase">
              ALBA HAIR
            </span>
            <span className="text-[9px] tracking-[0.35em] text-[#C5A059] uppercase font-semibold -mt-1">
              PARIS • SOINS CAPILLAIRES
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id, link.href);
                }}
                className={`text-sm tracking-wide transition-colors py-1 relative ${
                  activeSection === link.id
                    ? 'text-[#C5A059] font-semibold'
                    : 'text-[#2D1C13]/80 hover:text-[#C5A059]'
                }`}
              >
                {link.name}
                {activeSection === link.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C5A059] rounded-full" />
                )}
              </a>
            ))}
          </div>

          {/* Action Icons */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Diagnostic Hair Quiz Trigger */}
            <button
              id="header-quiz-btn"
              onClick={onOpenDiagnostic}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full bg-[#F9ECEC] text-[#2D1C13] border border-[#E8C4C4] hover:border-[#C5A059] hover:bg-[#F3DBDB] transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Diagnostic Capillaire</span>
            </button>

            {/* Direct WhatsApp Quick Chat */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-[#25D366] hover:scale-110 transition-transform relative hidden sm:block"
              title="Discuter sur WhatsApp"
            >
              <MessageCircle className="w-5 h-5 fill-[#25D366]/10" />
            </a>

            {/* Cart Button */}
            <button
              id="header-cart-btn"
              onClick={onOpenCart}
              className="relative p-2 text-[#2D1C13] hover:text-[#C5A059] transition-colors"
              aria-label="Voir le panier"
            >
              <ShoppingBag className="w-6 h-6" />
              {totalItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#C5A059] text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center animate-bounce shadow-md">
                  {totalItemsCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FAF7F2] border-b border-[#EAE2D5] px-6 py-6 shadow-xl animate-fadeIn">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id, link.href);
                  }}
                  className={`text-base font-medium py-2 border-b border-[#EAE2D5]/50 flex justify-between items-center ${
                    activeSection === link.id ? 'text-[#C5A059] font-bold' : 'text-[#2D1C13]'
                  }`}
                >
                  <span>{link.name}</span>
                  {activeSection === link.id && <span className="w-2 h-2 rounded-full bg-[#C5A059]"></span>}
                </a>
              ))}

              <div className="pt-2 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenDiagnostic();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-[#F9ECEC] border border-[#E8C4C4] text-[#2D1C13] font-semibold text-sm rounded-lg"
                >
                  <Sparkles className="w-4 h-4 text-[#C5A059]" />
                  <span>Faire mon Diagnostic Capillaire</span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 bg-[#25D366] text-white font-semibold text-sm rounded-lg shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Commander via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
