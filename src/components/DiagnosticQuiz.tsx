import React, { useState } from 'react';
import { QUIZ_QUESTIONS, PRODUCTS } from '../data/mockData';
import { Product, ProductCategory } from '../types';
import { Sparkles, X, Check, ArrowRight, RefreshCw, ShoppingBag } from 'lucide-react';

interface DiagnosticQuizProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export const DiagnosticQuiz: React.FC<DiagnosticQuizProps> = ({
  isOpen,
  onClose,
  onAddToCart,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<ProductCategory[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);

  if (!isOpen) return null;

  const handleSelectOption = (catPref: ProductCategory) => {
    const updated = [...answers, catPref];
    setAnswers(updated);

    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers([]);
    setIsCompleted(false);
  };

  // Find recommended products based on user answers
  const recommendedCategory = answers[answers.length - 1] || 'huiles';
  const recommendedProducts = PRODUCTS.filter(
    (p) => p.categorySlug === recommendedCategory || p.isBestseller
  ).slice(0, 2);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 border border-[#EAE2D5] shadow-2xl relative">
        
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#2D1C13]/60 hover:text-[#2D1C13]"
        >
          <X className="w-5 h-5" />
        </button>

        {!isCompleted ? (
          <div>
            {/* Header */}
            <div className="text-center space-y-2 mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F9ECEC] text-[#2D1C13] text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Diagnostic Sur-Mesure • Étape {currentStep + 1} / {QUIZ_QUESTIONS.length}</span>
              </div>
              <h3 className="font-serif-luxury text-2xl font-bold text-[#2D1C13]">
                Mon Diagnostic Capillaire ALBA
              </h3>
            </div>

            {/* Question Card */}
            <div className="space-y-4">
              <h4 className="text-sm sm:text-base font-bold text-[#2D1C13] text-center">
                {QUIZ_QUESTIONS[currentStep].question}
              </h4>

              <div className="space-y-2.5 pt-2">
                {QUIZ_QUESTIONS[currentStep].options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleSelectOption(opt.categoryPreference)}
                    className="w-full text-left p-4 rounded-xl border border-[#EAE2D5] hover:border-[#C5A059] hover:bg-[#FAF7F2] transition-all flex items-center justify-between group"
                  >
                    <div>
                      <div className="text-xs font-bold text-[#2D1C13] group-hover:text-[#C5A059]">
                        {opt.label}
                      </div>
                      <div className="text-[11px] text-[#2D1C13]/60">
                        {opt.description}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#C5A059] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Results Step */
          <div className="text-center space-y-6">
            <div className="w-14 h-14 rounded-full bg-[#F9ECEC] text-[#C5A059] flex items-center justify-center mx-auto shadow-inner">
              <Sparkles className="w-7 h-7" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase text-[#C5A059] tracking-widest block mb-1">
                Diagnostic Terminé !
              </span>
              <h3 className="font-serif-luxury text-2xl font-bold text-[#2D1C13]">
                Votre Routine Capillaire Idéale
              </h3>
              <p className="text-xs text-[#2D1C13]/70 mt-1">
                Basé sur la texture de vos cheveux et votre profil d'hydratation, voici vos indispensables ALBA HAIR.
              </p>
            </div>

            {/* Recommended Products List */}
            <div className="space-y-3 text-left">
              {recommendedProducts.map((product) => (
                <div
                  key={product.id}
                  className="p-3 bg-[#FAF7F2] rounded-2xl border border-[#EAE2D5] flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-12 h-12 rounded-xl object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h5 className="font-serif-luxury text-sm font-bold text-[#2D1C13]">
                        {product.name}
                      </h5>
                      <span className="text-xs font-bold text-[#C5A059]">
                        {product.priceFcfa.toLocaleString('fr-FR')} FCFA
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => onAddToCart(product)}
                    className="px-3 py-1.5 rounded-lg btn-gold text-[11px] font-bold uppercase"
                  >
                    + Ajouter
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={resetQuiz}
                className="flex-1 py-2.5 rounded-xl border border-[#EAE2D5] text-xs font-bold text-[#2D1C13] flex items-center justify-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Refaire le test</span>
              </button>
              <button
                onClick={onClose}
                className="flex-1 py-2.5 rounded-xl bg-[#2D1C13] text-white text-xs font-bold uppercase"
              >
                Terminer
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
