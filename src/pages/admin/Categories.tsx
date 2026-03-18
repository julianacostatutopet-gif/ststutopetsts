import React, { useState, useEffect } from 'react';
import { BlogService } from '../../services/blogService';
import { motion, AnimatePresence } from 'motion/react';

export default function Categories() {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newCategory, setNewCategory] = useState({ name: '', icon: 'category' });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setLoading(true);
    const data = await BlogService.getCategories();
    if (data) setCategories(data);
    setLoading(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await BlogService.createCategory(newCategory.name, newCategory.icon);
    setIsModalOpen(false);
    setNewCategory({ name: '', icon: 'category' });
    fetchCategories();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Deseja excluir esta categoria? Isso não removerá os artigos, mas eles ficarão sem categoria.')) {
      await BlogService.deleteCategory(id);
      fetchCategories();
    }
  };

  const commonIcons = [
    'category', 'pets', 'health_and_safety', 'restaurant', 'medication', 
    'potted_plant', 'wash', 'content_cut', 'school', 'play_circle'
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Gerenciar Categorias</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">Organize seus artigos por tópicos.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary/90"
        >
          <span className="material-symbols-outlined text-xl">add</span>
          Nova Categoria
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          <div className="col-span-full py-10 text-center text-slate-400">Carregando categorias...</div>
        ) : categories.length === 0 ? (
          <div className="col-span-full py-10 text-center text-slate-400">Nenhuma categoria criada.</div>
        ) : (
          categories.map((cat) => (
            <motion.div
              layout
              key={cat.id}
              className="group flex items-center justify-between rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100 dark:bg-slate-800 dark:ring-slate-700"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <span className="material-symbols-outlined">{cat.icon || 'category'}</span>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">{cat.name}</h3>
                  <div className="mt-1 flex items-center gap-2">
                    <p className="text-[10px] text-slate-400 font-mono italic">/{cat.slug}</p>
                    <span className="h-1 w-1 rounded-full bg-slate-300"></span>
                    <p className="text-[10px] font-bold text-primary uppercase tracking-tight">
                      {cat.post_count || 0} {cat.post_count === 1 ? 'artigo' : 'artigos'}
                    </p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => handleDelete(cat.id)}
                className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-400 opacity-0 transition-all hover:bg-red-50 hover:text-red-500 group-hover:opacity-100 dark:hover:bg-red-900/20"
              >
                <span className="material-symbols-outlined">delete</span>
              </button>
            </motion.div>
          ))
        )}
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 backdrop-blur-sm bg-slate-900/40">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl dark:bg-slate-800"
            >
              <h2 className="mb-6 text-2xl font-bold dark:text-white">Nova Categoria</h2>
              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="mb-1 block text-sm font-bold text-slate-700 dark:text-slate-300">Nome da Categoria</label>
                  <input
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:bg-slate-900 dark:border-slate-700 dark:text-white outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Ex: Treinamento"
                    value={newCategory.name}
                    onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="mb-3 block text-sm font-bold text-slate-700 dark:text-slate-300">Ícone</label>
                  <div className="grid grid-cols-5 gap-2">
                    {commonIcons.map((icon) => (
                      <button
                        key={icon}
                        type="button"
                        onClick={() => setNewCategory({ ...newCategory, icon })}
                        className={`flex h-12 items-center justify-center rounded-xl border-2 transition-all ${
                          newCategory.icon === icon 
                            ? 'border-primary bg-primary/10 text-primary' 
                            : 'border-transparent bg-slate-50 text-slate-400 hover:bg-slate-100 dark:bg-slate-900'
                        }`}
                      >
                        <span className="material-symbols-outlined">{icon}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mt-8 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="rounded-xl px-6 py-2 font-bold text-slate-500 hover:bg-slate-100 transition"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-primary px-8 py-2 font-bold text-white shadow-lg shadow-primary/20"
                  >
                    Criar Categoria
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
