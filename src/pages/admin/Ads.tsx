import React, { useState, useEffect } from 'react';
import { BlogService } from '../../services/blogService';
import { motion } from 'motion/react';

export default function AdsManagement() {
  const [ads, setAds] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingAd, setEditingAd] = useState<any>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetchAds();
  }, []);

  const fetchAds = async () => {
    setLoading(true);
    const data = await BlogService.getAds();
    if (data) setAds(data);
    setLoading(false);
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    await BlogService.updateAd(editingAd.location_id, {
      code: editingAd.code,
      is_active: editingAd.is_active
    });
    setSuccess(true);
    setEditingAd(null);
    fetchAds();
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="p-6 lg:p-10">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Gerenciamento de Anúncios</h1>
        <p className="text-slate-500">Configure seus blocos do Google AdSense em posições estratégicas.</p>
      </div>

      {success && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 rounded-xl bg-green-100 p-4 text-green-700 font-bold"
        >
          Anúncio atualizado com sucesso!
        </motion.div>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {ads.map((ad) => (
          <div key={ad.id} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100 dark:bg-slate-800 dark:ring-slate-700">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-widest text-primary">{ad.location_id}</span>
              <div className={`h-3 w-3 rounded-full ${ad.is_active ? 'bg-green-500' : 'bg-slate-300'}`}></div>
            </div>
            <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">{ad.label}</h3>
            <p className="mb-6 text-sm text-slate-500 line-clamp-2">
              {ad.code ? 'Código configurado' : 'Aguardando código do AdSense'}
            </p>
            <button 
              onClick={() => setEditingAd(ad)}
              className="w-full rounded-xl bg-slate-100 py-3 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-200"
            >
              Configurar Posição
            </button>
          </div>
        ))}
      </div>

      {/* Modal de Edição */}
      {editingAd && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 backdrop-blur-sm bg-slate-900/40">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-2xl rounded-3xl bg-white p-8 dark:bg-slate-800 shadow-2xl"
          >
            <h2 className="mb-2 text-2xl font-bold dark:text-white">Configurar: {editingAd.label}</h2>
            <p className="mb-6 text-sm text-slate-500">Cole o código da "Unidade de Anúncio" fornecido pelo Google AdSense.</p>
            
            <form onSubmit={handleUpdate} className="space-y-6">
              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-300">Código AdSense (HTML/JS)</label>
                <textarea 
                  className="w-full h-48 rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs dark:bg-slate-900 dark:border-slate-700 dark:text-green-400 focus:ring-2 focus:ring-primary outline-none"
                  value={editingAd.code || ''}
                  onChange={(e) => setEditingAd({ ...editingAd, code: e.target.value })}
                  placeholder='<ins class="adsbygoogle" ...></ins>'
                ></textarea>
              </div>

              <div className="flex items-center gap-3">
                <input 
                  type="checkbox" 
                  id="active-ad"
                  checked={editingAd.is_active}
                  onChange={(e) => setEditingAd({ ...editingAd, is_active: e.target.checked })}
                  className="h-5 w-5 rounded border-slate-300 text-primary focus:ring-primary"
                />
                <label htmlFor="active-ad" className="text-sm font-bold text-slate-700 dark:text-slate-300">Ativar anúncio nesta posição</label>
              </div>

              <div className="flex justify-end gap-3 pt-6 border-t border-slate-100 dark:border-slate-700">
                <button type="button" onClick={() => setEditingAd(null)} className="rounded-xl px-6 py-3 font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700">Cancelar</button>
                <button type="submit" className="rounded-xl bg-primary px-10 py-3 font-bold text-white shadow-lg shadow-primary/20">Salvar AdSense</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
