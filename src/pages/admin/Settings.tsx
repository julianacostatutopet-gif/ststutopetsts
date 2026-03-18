import React, { useState, useEffect } from 'react';
import { BlogService } from '../../services/blogService';
import { motion } from 'motion/react';

export default function Settings() {
  const [headScripts, setHeadScripts] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    setLoading(true);
    const data = await BlogService.getSettings();
    if (data) {
      const head = data.find((s: any) => s.key === 'head_scripts');
      if (head) setHeadScripts(head.value);
    }
    setLoading(false);
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage({ type: '', text: '' });
    try {
      await BlogService.updateSetting('head_scripts', headScripts);
      setMessage({ type: 'success', text: 'Configurações salvas com sucesso!' });
      // Limpar mensagem após 3 segundos
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      console.error('Erro ao salvar settings:', error);
      setMessage({ type: 'error', text: 'Erro ao salvar as configurações.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-6 lg:p-10 space-y-8">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Configurações Gerais</h1>
        <p className="text-slate-500 dark:text-slate-400">Gerencie scripts de terceiros e integrações do site.</p>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-xl overflow-hidden">
        <div className="p-8 space-y-6">
          <div className="flex items-center gap-4 mb-2">
            <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">code</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Injeção de Código (HEAD)</h2>
              <p className="text-xs text-slate-500">Estes códigos serão inseridos dentro da tag &lt;head&gt; em todas as páginas públicas.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <label 
                className="absolute -top-3 left-6 px-2 bg-white dark:bg-slate-900 text-[10px] font-black uppercase tracking-widest text-primary"
              >
                Scripts HTML
              </label>
              <textarea
                value={headScripts}
                onChange={(e) => setHeadScripts(e.target.value)}
                placeholder="Cole aqui seus scripts do AdSense, Meta tags de verificação, etc..."
                className="w-full h-80 rounded-3xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 p-6 font-mono text-sm text-slate-700 dark:text-slate-300 outline-none focus:border-primary transition-all resize-none"
              />
            </div>

            <div className="rounded-2xl bg-blue-50 dark:bg-blue-900/20 p-4 border border-blue-100 dark:border-blue-800/50 flex gap-4">
              <span className="material-symbols-outlined text-blue-500">info</span>
              <p className="text-xs text-blue-700 dark:text-blue-300 leading-relaxed">
                <strong>Dica:</strong> Use este campo para scripts do <strong>Google AdSense</strong>, <strong>Analytics</strong>, 
                <strong>Pixel do Facebook</strong> ou meta tags de verificação como <strong>Pinterest</strong> e <strong>Google Search Console</strong>.
              </p>
            </div>
          </div>
        </div>

        <div className="px-8 py-6 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {message.text && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }} 
                animate={{ opacity: 1, x: 0 }}
                className={`flex items-center gap-2 text-sm font-bold ${message.type === 'success' ? 'text-green-500' : 'text-red-500'}`}
              >
                <span className="material-symbols-outlined text-lg">
                  {message.type === 'success' ? 'check_circle' : 'error'}
                </span>
                {message.text}
              </motion.div>
            )}
          </div>
          
          <button
            onClick={handleSave}
            disabled={loading || saving}
            className="flex items-center gap-2 rounded-2xl bg-primary px-10 py-4 font-bold text-white shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
          >
            {saving ? (
              <span className="material-symbols-outlined animate-spin">sync</span>
            ) : (
              <span className="material-symbols-outlined">save</span>
            )}
            {saving ? 'Gravando...' : 'Salvar Alterações'}
          </button>
        </div>
      </div>
    </div>
  );
}
