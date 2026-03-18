import { useState, useEffect } from 'react';
import { BlogService } from '../../services/blogService';

export default function Dashboard() {
  const [stats, setStats] = useState({
    posts: 0,
    categories: 0,
    views: '12.4k',
    users: 0
  });
  const [recentPosts, setRecentPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSeoModalOpen, setIsSeoModalOpen] = useState(false);
  const [activeTip, setActiveTip] = useState(0);

  const seoTips = [
    {
      title: 'Frequência é Tudo',
      text: 'Postar pelo menos 2 vezes por semana sinaliza ao Google que seu blog é uma fonte ativa e confiável de informação.',
      cta: 'Ver Checklist'
    },
    {
      title: 'Poder das Palavras-Chave',
      text: 'Use termos como "como cuidar de" ou "melhor ração para" no título para atrair buscas diretas de tutores.',
      cta: 'Ver Dicas'
    },
    {
      title: 'Imagens e SEO',
      text: 'Sempre adicione um texto descritivo (ALT) às fotos dos seus artigos para aparecer no Google Imagens.',
      cta: 'Dica de Imagem'
    }
  ];

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      const [posts, categories, profiles] = await Promise.all([
        BlogService.getPosts(),
        BlogService.getCategories(),
        BlogService.getProfiles()
      ]);

      const totalViews = posts?.reduce((acc: number, post: any) => acc + (post.views || 0), 0) || 0;

      setStats({
        posts: posts?.length || 0,
        categories: categories?.length || 0,
        views: totalViews >= 1000 ? `${(totalViews / 1000).toFixed(1)}k` : totalViews.toString(),
        users: profiles?.length || 0
      });

      if (posts) {
        setRecentPosts(posts.slice(0, 5));
      }
      setActiveTip(Math.floor(Math.random() * seoTips.length));
      setLoading(false);
    };

    fetchStats();
  }, []);

  const cards = [
    { title: 'Total de Artigos', value: stats.posts, icon: 'article', color: 'bg-blue-500' },
    { title: 'Visualizações', value: stats.views, icon: 'visibility', color: 'bg-green-500' },
    { title: 'Categorias', value: stats.categories, icon: 'category', color: 'bg-purple-500' },
    { title: 'Membros', value: stats.users, icon: 'group', color: 'bg-orange-500' },
  ];

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Bem-vindo ao Painel</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">Aqui está o que está acontecendo com o TutoPet hoje.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div key={card.title} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100 dark:bg-slate-800 dark:ring-slate-700">
            <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${card.color} text-white shadow-lg shadow-${card.color.split('-')[1]}-200`}>
              <span className="material-symbols-outlined">{card.icon}</span>
            </div>
            <p className="text-sm font-medium text-slate-500">{card.title}</p>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{card.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-100 dark:bg-slate-800 dark:ring-slate-700">
          <h3 className="mb-6 text-lg font-bold text-slate-900 dark:text-white">Atividade Recente</h3>
          <div className="space-y-6">
            {loading ? (
              <p className="text-slate-400 italic">Carregando atividade...</p>
            ) : recentPosts.length === 0 ? (
              <p className="text-slate-400 italic">Nenhum post recente.</p>
            ) : (
              recentPosts.map((post) => (
                <div key={post.id} className="flex gap-4">
                  <div className="h-10 w-10 flex-shrink-0 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-xl">article</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {post.authorName || 'Um editor'} publicou "{post.title}"
                    </p>
                    <p className="text-xs text-slate-500">
                      {new Date(post.createdAt).toLocaleDateString()} às {new Date(post.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
        
        <div className="rounded-3xl bg-primary p-8 text-white shadow-xl shadow-primary/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <span className="material-symbols-outlined text-9xl">lightbulb</span>
          </div>
          <div className="relative z-10">
            <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Dica TutoPet</p>
            <h3 className="mb-2 text-2xl font-bold">{seoTips[activeTip].title}</h3>
            <p className="text-sm opacity-90 leading-relaxed max-w-sm">
              {seoTips[activeTip].text}
            </p>
            <button 
              onClick={() => setIsSeoModalOpen(true)}
              className="mt-6 rounded-xl bg-white px-6 py-2.5 text-sm font-bold text-primary transition-all hover:bg-slate-50 hover:scale-105 active:scale-95"
            >
              {seoTips[activeTip].cta}
            </button>
          </div>
        </div>
      </div>

      {/* SEO Checklist Modal */}
      {isSeoModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 backdrop-blur-sm bg-slate-900/60">
          <div className="w-full max-w-lg rounded-3xl bg-white p-8 shadow-2xl dark:bg-slate-800">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">task_alt</span>
                Checklist de SEO
              </h2>
              <button onClick={() => setIsSeoModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <div className="space-y-4 text-slate-600 dark:text-slate-400">
              <div className="flex gap-3">
                <span className="text-primary font-bold">1.</span>
                <p><strong>Título curto e direto:</strong> Deve ter entre 50 e 60 caracteres.</p>
              </div>
              <div className="flex gap-3">
                <span className="text-primary font-bold">2.</span>
                <p><strong>Palavra-chave:</strong> Deve aparecer no primeiro parágrafo.</p>
              </div>
              <div className="flex gap-3">
                <span className="text-primary font-bold">3.</span>
                <p><strong>Hierarquia:</strong> Use H2 e H3 para organizar o texto.</p>
              </div>
              <div className="flex gap-3">
                <span className="text-primary font-bold">4.</span>
                <p><strong>Tags Alt:</strong> Todas as imagens precisam de descrição.</p>
              </div>
              <div className="flex gap-3 border-t border-slate-100 dark:border-slate-700 pt-4">
                <span className="material-symbols-outlined text-green-500">info</span>
                <p className="text-xs italic">Seguir esses passos ajuda seu artigo a aparecer na primeira página do Google.</p>
              </div>
            </div>

            <button 
              onClick={() => setIsSeoModalOpen(false)}
              className="mt-8 w-full rounded-xl bg-slate-900 py-3 font-bold text-white dark:bg-white dark:text-slate-900"
            >
              Entendi, obrigado!
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
