import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Verifica se o usuário já deu consentimento
    const consent = localStorage.getItem('tutopet-cookie-consent');
    if (!consent) {
      // Pequeno delay para não aparecer imediatamente ao carregar
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('tutopet-cookie-consent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('tutopet-cookie-consent', 'declined');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed bottom-6 left-6 right-6 z-[100] mx-auto max-w-4xl"
        >
          <div className="overflow-hidden rounded-[2rem] border border-slate-100 bg-white/95 p-6 shadow-2xl backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/95 md:p-8">
            <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:gap-10">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <span className="material-symbols-outlined text-4xl">cookie</span>
              </div>
              
              <div className="flex-1 space-y-2">
                <h3 className="text-xl font-black tracking-tight text-slate-900 dark:text-white">
                  Valorizamos sua privacidade
                </h3>
                <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  Utilizamos cookies para melhorar sua experiência, analisar o tráfego do site e exibir anúncios personalizados. 
                  Ao clicar em "Aceitar", você concorda com o uso de cookies conforme nossa{' '}
                  <Link to="/politica-de-privacidade" className="font-bold text-primary hover:underline">
                    Política de Privacidade
                  </Link>.
                </p>
              </div>

              <div className="flex w-full flex-col gap-3 sm:flex-row md:w-auto">
                <button
                  onClick={handleDecline}
                  className="w-full rounded-2xl border-2 border-slate-100 bg-white px-6 py-3 text-sm font-black text-slate-500 transition-all hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800 sm:w-auto"
                >
                  Recusar
                </button>
                <button
                  onClick={handleAccept}
                  className="w-full rounded-2xl bg-primary px-10 py-3 text-sm font-black text-white shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95 sm:w-auto"
                >
                  Aceitar Tudo
                </button>
              </div>
            </div>
            
            {/* Indicador sutil de CookieYes Style */}
            <div className="mt-4 flex justify-end">
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-300 dark:text-slate-600">
                Segurança TutoPet &copy; 2024
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
