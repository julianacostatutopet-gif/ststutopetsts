import React, { useState, useEffect, useRef } from 'react';
import { BlogService } from '../../services/blogService';
import { motion, AnimatePresence } from 'motion/react';

export default function Media() {
  const [files, setFiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchMedia();
  }, []);

  const fetchMedia = async () => {
    setLoading(true);
    const data = await BlogService.listMedia();
    if (data) setFiles(data);
    setLoading(false);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const url = await BlogService.uploadImage(file);
      if (url) {
        await fetchMedia();
      }
    } catch (error) {
      alert('Erro ao enviar imagem');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (path: string) => {
    if (window.confirm('Excluir esta mídia permanentemente? Artigos que usam esta imagem ficarão quebrados.')) {
      await BlogService.deleteMedia(path);
      await fetchMedia();
    }
  };

  const copyToClipboard = (url: string) => {
    navigator.clipboard.writeText(url);
    alert('URL copiada para a área de transferência!');
  };

  const filteredFiles = files.filter(file => 
    file.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 lg:p-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Biblioteca de Mídia</h1>
          <p className="text-slate-500 dark:text-slate-400">Gerencie todas as imagens carregadas no blog.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative group">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">search</span>
            <input 
              type="text" 
              placeholder="Buscar arquivos..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 pr-6 py-3 rounded-2xl border-2 border-slate-100 bg-white dark:bg-slate-800 dark:border-slate-700 dark:text-white outline-none focus:border-primary transition-all w-full md:w-64"
            />
          </div>
          
          <button 
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="flex items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-3 font-bold text-white shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
          >
            {isUploading ? (
              <span className="material-symbols-outlined animate-spin text-xl">sync</span>
            ) : (
              <span className="material-symbols-outlined text-xl">upload</span>
            )}
            {isUploading ? 'Enviando...' : 'Carregar Mídia'}
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleUpload} 
            className="hidden" 
            accept="image/*"
          />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-500">
              <span className="material-symbols-outlined">image</span>
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-slate-400">Total de Arquivos</p>
              <p className="text-2xl font-black text-slate-900 dark:text-white">{files.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-2xl bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center text-orange-500">
              <span className="material-symbols-outlined">cloud_circle</span>
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-slate-400">Armazenamento</p>
              <p className="text-2xl font-black text-slate-900 dark:text-white">Posts / Gallery</p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-2xl bg-green-50 dark:bg-green-900/20 flex items-center justify-center text-green-500">
              <span className="material-symbols-outlined">check_circle</span>
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-slate-400">Status do Bucket</p>
              <p className="text-2xl font-black text-slate-900 dark:text-white">Ativo</p>
            </div>
          </div>
        </div>
      </div>

      {/* Media Grid */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-32 space-y-4">
          <span className="material-symbols-outlined animate-spin text-6xl text-primary/30">sync</span>
          <p className="font-bold text-slate-400 italic">Sincronizando biblioteca...</p>
        </div>
      ) : filteredFiles.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 text-center bg-white dark:bg-slate-900 rounded-[3rem] border-2 border-dashed border-slate-100 dark:border-slate-800">
          <div className="h-20 w-20 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center mb-6 text-slate-300">
            <span className="material-symbols-outlined text-4xl">inventory_2</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Nenhuma mídia encontrada</h2>
          <p className="text-slate-500 max-w-xs mt-2">Sua galeria está vazia. Comece carregando algumas imagens.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          <AnimatePresence>
            {filteredFiles.map((file, idx) => (
              <motion.div
                key={file.id || idx}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group relative aspect-square rounded-[2rem] overflow-hidden bg-slate-100 dark:bg-slate-800 shadow-md ring-1 ring-slate-200 dark:ring-slate-700 hover:ring-primary transition-all duration-300"
              >
                <img 
                  src={file.url} 
                  alt={file.name} 
                  className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" 
                />
                
                {/* Actions Overlay */}
                <div className="absolute inset-0 bg-slate-900/60 flex flex-col items-center justify-center gap-3 opacity-0 group-hover:opacity-100 backdrop-blur-[2px] transition-all duration-300">
                  <button 
                    onClick={() => copyToClipboard(file.url)}
                    className="w-10 h-10 rounded-full bg-white text-slate-900 flex items-center justify-center hover:bg-primary hover:text-white transition-colors cursor-pointer"
                    title="Copiar URL"
                  >
                    <span className="material-symbols-outlined text-sm">link</span>
                  </button>
                  <button 
                    onClick={() => handleDelete(file.path)}
                    className="w-10 h-10 rounded-full bg-white text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors cursor-pointer"
                    title="Excluir"
                  >
                    <span className="material-symbols-outlined text-sm">delete</span>
                  </button>
                </div>

                {/* Info Bar */}
                <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform bg-white/90 dark:bg-slate-900/90 backdrop-blur-md">
                  <p className="text-[10px] font-black text-slate-900 dark:text-white truncate uppercase tracking-tighter">
                    {file.name}
                  </p>
                  <p className="text-[8px] font-bold text-slate-500 dark:text-slate-400">
                    {(file.metadata?.size / 1024).toFixed(0)} KB • JPG/PNG
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
