import React, { useState, useEffect } from 'react';
import { BlogService } from '../../services/blogService';
import { motion, AnimatePresence } from 'motion/react';
import { Editor } from '@tinymce/tinymce-react';

export default function PagesManagement() {
  const [pages, setPages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [currentPage, setCurrentPage] = useState<any>({
    title: '',
    content: '',
    show_in_header: false,
    show_in_footer: true
  });

  useEffect(() => {
    fetchPages();
  }, []);

  const fetchPages = async () => {
    setLoading(true);
    const data = await BlogService.getPages();
    if (data) setPages(data);
    setLoading(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (currentPage.id) {
      await BlogService.updatePage(currentPage.id, currentPage);
    } else {
      await BlogService.createPage(currentPage);
    }
    setIsModalOpen(false);
    fetchPages();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Tem certeza que deseja excluir esta página?')) {
      await BlogService.deletePage(id);
      fetchPages();
    }
  };

  const openModal = (page: any = null) => {
    if (page) {
      setCurrentPage(page);
    } else {
      setCurrentPage({
        title: '',
        content: '',
        show_in_header: false,
        show_in_footer: true
      });
    }
    setIsModalOpen(true);
  };

  return (
    <div className="p-6 lg:p-10">
      <div className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Páginas Institucionais</h1>
          <p className="text-slate-500">Crie páginas como 'Sobre', 'Contato' ou 'Termos de Uso'</p>
        </div>
        <button 
          onClick={() => openModal()}
          className="flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 active:scale-95"
        >
          <span className="material-symbols-outlined">add</span>
          Nova Página
        </button>
      </div>

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-100 dark:bg-slate-800 dark:ring-slate-700">
        <table className="w-full text-left">
          <thead className="bg-slate-50 dark:bg-slate-900/50">
            <tr>
              <th className="px-6 py-4 text-sm font-bold text-slate-700 dark:text-slate-300">Título</th>
              <th className="px-6 py-4 text-sm font-bold text-slate-700 dark:text-slate-300">Slug</th>
              <th className="px-6 py-4 text-sm font-bold text-slate-700 dark:text-slate-300">Exibir no Header</th>
              <th className="px-6 py-4 text-sm font-bold text-slate-700 dark:text-slate-300">Exibir no Footer</th>
              <th className="px-6 py-4 text-sm font-bold text-slate-700 dark:text-slate-300 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
            {loading ? (
              <tr><td colSpan={5} className="p-10 text-center text-slate-400">Carregando...</td></tr>
            ) : pages.length === 0 ? (
              <tr><td colSpan={5} className="p-10 text-center text-slate-400">Nenhuma página criada.</td></tr>
            ) : (
              pages.map((page) => (
                <tr key={page.id} className="group hover:bg-slate-50 dark:hover:bg-slate-900/30 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-bold text-slate-900 dark:text-white">{page.title}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500 italic">/{page.slug}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-bold ${page.show_in_header ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-400'}`}>
                      <span className="material-symbols-outlined text-sm">{page.show_in_header ? 'check' : 'close'}</span>
                      {page.show_in_header ? 'Sim' : 'Não'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-bold ${page.show_in_footer ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-400'}`}>
                      <span className="material-symbols-outlined text-sm">{page.show_in_footer ? 'check' : 'close'}</span>
                      {page.show_in_footer ? 'Sim' : 'Não'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => openModal(page)} className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400">
                        <span className="material-symbols-outlined text-sm">edit</span>
                      </button>
                      <button onClick={() => handleDelete(page.id)} className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/30 dark:text-red-400">
                        <span className="material-symbols-outlined text-sm">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 backdrop-blur-sm bg-slate-900/40">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-8 shadow-2xl dark:bg-slate-800"
            >
              <h2 className="mb-6 text-2xl font-bold dark:text-white">{currentPage.id ? 'Editar' : 'Nova'} Página</h2>
              <form onSubmit={handleSave} className="space-y-6">
                <div>
                  <label className="mb-1 block text-sm font-bold text-slate-700 dark:text-slate-300">Título da Página</label>
                  <input
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:bg-slate-900 dark:border-slate-700 dark:text-white focus:ring-2 focus:ring-primary outline-none"
                    value={currentPage.title}
                    onChange={(e) => setCurrentPage({ ...currentPage, title: e.target.value })}
                    required
                    placeholder="Ex: Política de Reembolso"
                  />
                </div>

                <div className="flex gap-10">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input 
                      type="checkbox"
                      className="h-5 w-5 rounded border-slate-300 text-primary focus:ring-primary"
                      checked={currentPage.show_in_header}
                      onChange={(e) => setCurrentPage({ ...currentPage, show_in_header: e.target.checked })}
                    />
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Exibir no Header</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input 
                      type="checkbox"
                      className="h-5 w-5 rounded border-slate-300 text-primary focus:ring-primary"
                      checked={currentPage.show_in_footer}
                      onChange={(e) => setCurrentPage({ ...currentPage, show_in_footer: e.target.checked })}
                    />
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Exibir no Footer</span>
                  </label>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-300">Conteúdo da Página</label>
                  <Editor
                    apiKey="ymrvtg08wil9hfpqgfml5ro5fegjzn08j7nu669whnslqeeg"
                    value={currentPage.content}
                    init={{
                      height: 400,
                      menubar: false,
                      plugins: ['advlist', 'autolink', 'lists', 'link', 'image', 'preview', 'anchor', 'searchreplace', 'visualblocks', 'code', 'fullscreen', 'insertdatetime', 'media', 'table', 'help', 'wordcount'],
                      toolbar: 'undo redo | blocks | bold italic forecolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | removeformat | help',
                      content_style: 'body { font-family:Plus Jakarta Sans,Arial,sans-serif; font-size:14px }'
                    }}
                    onEditorChange={(content) => setCurrentPage({ ...currentPage, content })}
                  />
                </div>

                <div className="mt-8 flex justify-end gap-3 pt-6 border-t border-slate-100 dark:border-slate-700">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="rounded-xl px-6 py-3 font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 transition">Cancelar</button>
                  <button type="submit" className="rounded-xl bg-primary px-10 py-3 font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary/90">Salvar Página</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
