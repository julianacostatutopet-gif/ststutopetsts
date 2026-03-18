import React, { useEffect } from 'react';

interface AdPlaceholderProps {
  id: string;
  className?: string;
  adCode?: string;
  isActive?: boolean;
}

export default function AdPlaceholder({ id, className = '', adCode, isActive }: AdPlaceholderProps) {
  useEffect(() => {
    if (isActive && adCode && window.adsbygoogle) {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (e) {
        console.error("Erro ao carregar anúncio:", e);
      }
    }
  }, [isActive, adCode]);

  if (!isActive || !adCode) return null;

  return (
    <div className={`ad-container my-8 flex flex-col items-center justify-center overflow-hidden rounded-xl bg-slate-50 dark:bg-slate-900/50 p-4 ring-1 ring-slate-100 dark:ring-slate-800 ${className}`}>
      <span className="mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">Publicidade</span>
      <div 
        className="min-h-[100px] w-full flex justify-center"
        dangerouslySetInnerHTML={{ __html: adCode }}
      />
    </div>
  );
}

// Estenda a interface Window para o AdSense
declare global {
  interface Window {
    adsbygoogle: any[];
  }
}
