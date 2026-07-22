import React, { useState, useEffect } from 'react';
import { Product, CartItem } from './types';
import { PRODUCTS } from './data/mockData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { VideoSection } from './components/VideoSection';
import { WhatsAppOrderSection } from './components/WhatsAppOrderSection';
import { ProductsSection } from './components/ProductsSection';
import { LocalPaymentSection } from './components/LocalPaymentSection';
import { InternationalShippingSection } from './components/InternationalShippingSection';
import { BoutiqueLocationSection } from './components/BoutiqueLocationSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { AboutSection } from './components/AboutSection';
import { BeforeAfterGallery } from './components/BeforeAfterGallery';
import { ReviewsSection } from './components/ReviewsSection';
import { BlogSection } from './components/BlogSection';
import { DiagnosticQuiz } from './components/DiagnosticQuiz';
import { ContactSection } from './components/ContactSection';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { CheckCircle2, Sparkles, X } from 'lucide-react';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('alba_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [activeSection, setActiveSection] = useState('accueil');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [diagnosticOpen, setDiagnosticOpen] = useState(false);
  const [appliedDiscount, setAppliedDiscount] = useState(0);

  // Toast Notification State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('alba_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error(e);
    }
  }, [cartItems]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleAddToCart = (product: Product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    showToast(`"${product.name}" a été ajouté à votre panier !`);
    setCartDrawerOpen(true);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
    showToast("Produit retiré du panier.");
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleScrollToProducts = () => {
    const el = document.getElementById('produits');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection('produits');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2D1C13] flex flex-col font-sans selection:bg-[#E8C4C4]">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 bg-[#2D1C13] text-[#FAF7F2] px-5 py-3 rounded-2xl shadow-2xl border border-[#C5A059] flex items-center space-x-3 text-xs font-semibold animate-slideDown">
          <Sparkles className="w-4 h-4 text-[#C5A059] shrink-0" />
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-gray-400 hover:text-white ml-2">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Header Navbar */}
      <Navbar
        cartItems={cartItems}
        onOpenCart={() => setCartDrawerOpen(true)}
        onOpenDiagnostic={() => setDiagnosticOpen(true)}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Main Page Content */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero
          onDiscoverClick={handleScrollToProducts}
          onOpenDiagnostic={() => setDiagnosticOpen(true)}
        />

        {/* 2. Brand Presentation Video Section (Section 9) */}
        <VideoSection onDiscoverProducts={handleScrollToProducts} />

        {/* 3. WhatsApp 30-Second Express Order Section (Section 8) */}
        <WhatsAppOrderSection />

        {/* 4. Products Shop Section */}
        <ProductsSection
          onAddToCart={(p) => handleAddToCart(p, 1)}
          onQuickView={(p) => setSelectedProduct(p)}
        />

        {/* 5. Local Payment Methods (Wave, Orange Money, Cash) (Section 11) */}
        <LocalPaymentSection />

        {/* 6. International Delivery & World Map (Section 12) */}
        <InternationalShippingSection />

        {/* 7. Boutique & Google Maps Location (Section 13) */}
        <BoutiqueLocationSection />

        {/* 3. About Section */}
        <AboutSection />

        {/* 4. Before / After Gallery Section */}
        <BeforeAfterGallery />

        {/* 5. Customer Reviews Section */}
        <ReviewsSection />

        {/* 6. Blog & Tips Section */}
        <BlogSection />

        {/* 7. Contact Section */}
        <ContactSection />
      </main>

      {/* Floating Elements & Modals */}
      <FloatingWhatsApp />

      <Footer onOpenDiagnostic={() => setDiagnosticOpen(true)} />

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onOpenCheckout={(disc) => {
          setAppliedDiscount(disc);
          setCheckoutModalOpen(true);
        }}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={checkoutModalOpen}
        onClose={() => setCheckoutModalOpen(false)}
        cartItems={cartItems}
        discountPercent={appliedDiscount}
        onClearCart={handleClearCart}
      />

      {/* Diagnostic Hair Quiz Modal */}
      <DiagnosticQuiz
        isOpen={diagnosticOpen}
        onClose={() => setDiagnosticOpen(false)}
        onAddToCart={(p) => handleAddToCart(p, 1)}
      />

    </div>
  );
}
