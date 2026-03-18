import React, { useState, useEffect, useRef } from 'react';
import { BlogService } from '../../services/blogService';
import { motion, AnimatePresence } from 'motion/react';
import { Editor } from '@tinymce/tinymce-react';
import { supabase } from '../../lib/supabase';

export default function PostsList() {
  const [posts, setPosts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [profiles, setProfiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [profile, setProfile] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [currentPost, setCurrentPost] = useState<any>({
    title: '',
    slug: '',
    content: '',
    category: '',
    authorName: '',
    author_id: '',
    coverImage: '',
    tags: []
  });

  const [slugChangedManually, setSlugChangedManually] = useState(false);

  const generateSlug = (text: string) => {
    return text
      .toLowerCase()
      .normalize('NFD') // Decompõe caracteres acentuados
      .replace(/[\u0300-\u036f]/g, '') // Remove os acentos
      .replace(/[^a-z0-9]/g, '-') // Substitui qualquer coisa que não seja letra ou número por hífen
      .replace(/-+/g, '-') // Remove hífens duplicados
      .replace(/^-+|-+$/g, ''); // Remove hífens no início ou fim
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTitle = e.target.value;
    const updates: any = { title: newTitle };
    
    if (!slugChangedManually) {
      updates.slug = generateSlug(newTitle);
    }
    
    setCurrentPost({ ...currentPost, ...updates });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchProfile = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      const { data } = await supabase.from('profiles').select('*').eq('id', session.user.id).single();
      if (data) setProfile(data);
    }
  };

  const fetchData = async () => {
    setLoading(true);
    await fetchProfile();
    const [postsData, catsData, profilesData] = await Promise.all([
      BlogService.getPosts(),
      BlogService.getCategories(),
      BlogService.getProfiles()
    ]);
    if (postsData) setPosts(postsData);
    if (profilesData) {
      setProfiles(profilesData);
      console.log('Perfis carregados:', profilesData.length);
    }
    if (catsData) {
      setCategories(catsData);
      if (catsData.length > 0 && !currentPost.category) {
        setCurrentPost(prev => ({ ...prev, category: catsData[0].name }));
      }
    }
    setLoading(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Se não houver author_id definido, usa o do perfil logado
    const finalAuthorId = currentPost.author_id || profile?.id;
    // Tenta encontrar o nome no array de profiles carregado
    const selectedAuthorProfile = profiles.find(p => p.id === finalAuthorId);
    
    // Fallback de nome: Perfil encontrado > Perfil logado > Nome que já estava > 'Autor TutoPet'
    const finalAuthorName = selectedAuthorProfile?.full_name || 
                           selectedAuthorProfile?.email || 
                           (finalAuthorId === profile?.id ? (profile?.full_name || profile?.email) : null) ||
                           currentPost.authorName || 
                           'Autor TutoPet';
    
    const postToSave = {
      ...currentPost,
      authorName: finalAuthorName,
      author_id: finalAuthorId
    };

    if (currentPost.id) {
      await BlogService.updatePost(currentPost.id, postToSave);
    } else {
      await BlogService.createPost(postToSave);
    }
    setIsModalOpen(false);
    fetchData();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Tem certeza que deseja excluir este artigo?')) {
      await BlogService.deletePost(id);
      fetchData();
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const publicUrl = await BlogService.uploadImage(file);
      if (publicUrl) {
        setCurrentPost({ ...currentPost, coverImage: publicUrl });
      }
    } catch (error) {
      alert('Erro ao fazer upload da imagem');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Gerenciar Artigos</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">Crie, edite e remova conteúdos do blog.</p>
        </div>
        <button
          onClick={() => {
            setCurrentPost({ 
              title: '', 
              slug: '', 
              content: '', 
              category: categories[0]?.name || 'Cachorros', 
              authorName: profile?.full_name || 'Admin', 
              author_id: profile?.id,
              tags: [] 
            });
            setSlugChangedManually(false);
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary/90"
        >
          <span className="material-symbols-outlined text-xl">add</span>
          Novo Artigo
        </button>
      </div>

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-100 dark:bg-slate-800 dark:ring-slate-700">
        <table className="w-full text-left">
          <thead className="bg-slate-50 dark:bg-slate-700/50">
            <tr>
               <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Artigo</th>
               <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Categoria</th>
               <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Autor</th>
               <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Data</th>
               <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Ações</th>
             </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
             {loading ? (
               <tr><td colSpan={5} className="py-10 text-center text-slate-400">Carregando...</td></tr>
             ) : posts.length === 0 ? (
               <tr><td colSpan={5} className="py-10 text-center text-slate-400">Nenhum post encontrado.</td></tr>
            ) : (
              posts.map((post) => (
                <tr key={post.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 overflow-hidden rounded-lg bg-slate-100">
                        {post.coverImage && <img src={post.coverImage} className="h-full w-full object-cover" />}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">{post.title}</p>
                        <p className="text-[10px] text-slate-400 font-mono italic">/{post.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                      {post.category}
                    </span>
                  </td>
                   <td className="px-6 py-4">
                     <div className="flex items-center gap-2">
                       <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center">
                         <span className="material-symbols-outlined text-xs text-primary font-bold">person</span>
                       </div>
                       <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                         {post.authorName || 'TutoPet'}
                       </span>
                     </div>
                   </td>
                   <td className="px-6 py-4 text-sm text-slate-500">
                     {new Date(post.createdAt).toLocaleDateString()}
                   </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => { 
                          setCurrentPost(post); 
                          setSlugChangedManually(true); // Se estamos editando, o slug já existe
                          setIsModalOpen(true); 
                        }}
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-600 hover:bg-primary hover:text-white dark:bg-slate-700 dark:text-slate-400 dark:hover:text-white"
                      >
                        <span className="material-symbols-outlined text-lg">edit</span>
                      </button>
                      <button
                        onClick={() => handleDelete(post.id)}
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white dark:bg-red-900/20"
                      >
                        <span className="material-symbols-outlined text-lg">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Post Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 backdrop-blur-sm bg-slate-900/40">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-8 shadow-2xl dark:bg-slate-800"
            >
              <h2 className="mb-6 text-2xl font-bold dark:text-white">{currentPost.id ? 'Editar' : 'Novo'} Artigo</h2>
              <form onSubmit={handleSave} className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-4">
                    <div>
                      <label className="mb-1 block text-sm font-bold text-slate-700 dark:text-slate-300">Título do Artigo</label>
                      <input
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:bg-slate-900 dark:border-slate-700 dark:text-white focus:ring-2 focus:ring-primary outline-none transition-all"
                        value={currentPost.title}
                        onChange={handleTitleChange}
                        required
                        placeholder="Ex: Como cuidar de um filhote"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-bold text-slate-700 dark:text-slate-300">URL Amigável (Slug)</label>
                      <div className="flex items-center gap-2">
                         <span className="text-xs text-slate-400 font-mono">/</span>
                         <input
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm dark:bg-slate-900 dark:border-slate-700 dark:text-white focus:ring-2 focus:ring-primary outline-none transition-all font-mono"
                          value={currentPost.slug}
                          onChange={(e) => {
                            setSlugChangedManually(true);
                            setCurrentPost({ ...currentPost, slug: e.target.value });
                          }}
                          required
                          placeholder="url-do-artigo"
                        />
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1">Este será o endereço permanente do seu artigo.</p>
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-bold text-slate-700 dark:text-slate-300">Categoria</label>
                      <select
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:bg-slate-900 dark:border-slate-700 dark:text-white focus:ring-2 focus:ring-primary outline-none transition-all"
                        value={currentPost.category}
                        onChange={(e) => setCurrentPost({ ...currentPost, category: e.target.value })}
                        required
                      >
                        <option value="" disabled>Selecione uma categoria</option>
                        {categories.map(cat => (
                          <option key={cat.id} value={cat.name}>{cat.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-bold text-slate-700 dark:text-slate-300">Autor do Artigo</label>
                      <select
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:bg-slate-900 dark:border-slate-700 dark:text-white focus:ring-2 focus:ring-primary outline-none transition-all"
                        value={currentPost.author_id || profile?.id || ''}
                        onChange={(e) => {
                          const selectedId = e.target.value;
                          const selectedProfile = profiles.find(p => p.id === selectedId);
                          
                          // Prioridade: Perfil selecionado da lista -> Perfil logado (se for ele) -> Nome atual -> 'Autor'
                          let name = 'Autor';
                          if (selectedProfile) {
                            name = selectedProfile.full_name || selectedProfile.email;
                          } else if (selectedId === profile?.id) {
                            name = profile.full_name || profile.email;
                          } else if (selectedId === '') {
                            name = 'Selecione...';
                          }

                          setCurrentPost({ 
                            ...currentPost, 
                            author_id: selectedId,
                            authorName: name
                          });
                        }}
                        required
                      >
                        <option value="">Selecione um autor...</option>
                        {/* Se a lista de perfis do DB falhar ou estiver vazia, mostramos o usuário atual pelo menos */}
                        {!profiles.some(p => p.id === profile?.id) && profile && (
                          <option value={profile.id}>{profile.full_name || profile.email} (Você)</option>
                        )}
                        {profiles.map(p => (
                          <option key={p.id} value={p.id}>
                            {p.full_name || p.email} {p.id === profile?.id ? '(Você)' : ''}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-bold text-slate-700 dark:text-slate-300">Tags (separadas por vírgula)</label>
                      <input
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:bg-slate-900 dark:border-slate-700 dark:text-white focus:ring-2 focus:ring-primary outline-none transition-all"
                        value={currentPost.tags ? currentPost.tags.join(', ') : ''}
                        onChange={(e) => {
                          const tagList = e.target.value.split(',').map(tag => tag.trim());
                          setCurrentPost({ ...currentPost, tags: tagList });
                        }}
                        placeholder="Ex: cachorros, saude, dicas"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-bold text-slate-700 dark:text-slate-300">Imagem de Capa</label>
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="group relative flex h-40 w-full cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 transition-all hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900"
                    >
                      {currentPost.coverImage ? (
                        <div className="relative h-full w-full p-2">
                          <img src={currentPost.coverImage} className="h-full w-full rounded-xl object-cover" />
                          <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                            <span className="material-symbols-outlined text-white">edit</span>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-slate-400">
                          <span className="material-symbols-outlined text-4xl">add_photo_alternate</span>
                          <p className="text-xs font-medium">{isUploading ? 'Enviando...' : 'Clique para selecionar'}</p>
                        </div>
                      )}
                      {isUploading && (
                        <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-white/60 dark:bg-slate-800/60 transition-all">
                          <span className="material-symbols-outlined animate-spin text-primary">sync</span>
                        </div>
                      )}
                    </div>
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      className="hidden"
                      accept="image/*"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-300">Conteúdo do Artigo</label>
                  <Editor
                    apiKey="ymrvtg08wil9hfpqgfml5ro5fegjzn08j7nu669whnslqeeg" // Recomendado pegar uma chave no site do TinyMCE para remover o aviso
                    value={currentPost.content}
                    init={{
                      height: 400,
                      menubar: false,
                      plugins: [
                        'advlist', 'autolink', 'lists', 'link', 'image', 'charmap', 'preview',
                        'anchor', 'searchreplace', 'visualblocks', 'code', 'fullscreen',
                        'insertdatetime', 'media', 'table', 'code', 'help', 'wordcount'
                      ],
                      toolbar: 'undo redo | blocks | ' +
                        'bold italic forecolor | alignleft aligncenter ' +
                        'alignright alignjustify | bullist numlist outdent indent | ' +
                        'removeformat | help',
                      content_style: 'body { font-family:Plus Jakarta Sans,Arial,sans-serif; font-size:14px }',
                      skin: (window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'oxide-dark' : 'oxide',
                      content_css: (window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'default'
                    }}
                    onEditorChange={(content) => setCurrentPost({ ...currentPost, content })}
                  />
                </div>

                <div className="mt-8 flex justify-end gap-3 pt-6 border-t border-slate-100 dark:border-slate-700">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="rounded-xl px-6 py-3 font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-primary px-10 py-3 font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Salvar Artigo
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
