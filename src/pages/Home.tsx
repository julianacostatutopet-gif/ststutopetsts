import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BlogService } from '../services/blogService';
import SEO from '../components/SEO';
import AdPlaceholder from '../components/AdPlaceholder';

export default function Home() {
  const [categories, setCategories] = useState<any[]>([]);
  const [posts, setPosts] = useState<any[]>([]);
  const [ads, setAds] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const [cats, arts, adsData] = await Promise.all([
        BlogService.getCategories(),
        BlogService.getPosts(),
        BlogService.getAds()
      ]);
      if (cats) setCategories(cats);
      if (arts) setPosts(arts);
      if (adsData) setAds(adsData);
      setLoading(false);
    };
    fetchData();
  }, []);

  const getAd = (locationId: string) => ads.find(a => a.location_id === locationId);

  return (
    <>
      <SEO 
        title="TutoPet - Seu Blog de Cuidados com Animais"
        description="Dicas de especialistas, guias de saúde e muito amor para garantir que seu pet tenha a vida mais feliz e saudável possível."
      />
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
      {/* Hero Section */}
      <section className="mb-20 grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="order-2 lg:order-1">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-bold text-primary">
            <span className="material-symbols-outlined text-base">star</span>
            <span>Guia Definitivo 2024</span>
          </div>
          <h1 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-5xl lg:text-6xl dark:text-white">
            Tudo o que seu <span className="text-primary">melhor amigo</span> precisa saber.
          </h1>
          <p className="mb-10 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            Dicas de especialistas, guias de saúde e muito amor para garantir que seu pet tenha a vida mais feliz e saudável possível.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/categoria" className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-4 font-bold text-white shadow-xl shadow-primary/30 transition-all hover:-translate-y-1 hover:bg-primary/90">
              Explorar Guias
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
            <Link to="/sobre" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 font-bold text-slate-700 shadow-sm ring-1 ring-slate-200 transition-all hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700 dark:hover:bg-slate-700">
              Conheça a Equipe
            </Link>
          </div>
        </div>
        <div className="order-1 lg:order-2 relative">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-primary/20 to-transparent blur-2xl"></div>
          <img alt="Cachorro feliz" className="relative z-10 w-full rounded-3xl object-cover shadow-2xl" src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=1000" />
          
          {/* Floating Badge */}
          <div className="absolute bottom-4 left-4 lg:-bottom-6 lg:-left-6 z-20 flex items-center gap-4 rounded-2xl bg-white p-4 shadow-xl dark:bg-slate-800">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600">
              <span className="material-symbols-outlined">verified</span>
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">Revisado por</p>
              <p className="text-xs text-slate-500">Veterinários</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categorias */}
      <section className="mb-20">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">O que você procura?</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400">Navegue por nossas categorias principais</p>
          </div>
          <Link to="/categoria" className="hidden items-center gap-1 text-sm font-bold text-primary hover:underline md:flex">
            Ver todas <span className="material-symbols-outlined text-base">arrow_forward</span>
          </Link>
        </div>
        
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
          {loading ? (
            <div className="col-span-full py-10 text-center text-slate-400">Carregando categorias...</div>
          ) : categories.length === 0 ? (
            <div className="col-span-full py-10 text-center text-slate-400">Nenhuma categoria encontrada.</div>
          ) : (
            categories.map((cat) => (
              <Link 
                key={cat.id}
                to={`/${cat.slug}`} 
                className="group relative flex flex-col items-center justify-center overflow-hidden rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-100 transition-all hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10 dark:bg-slate-800 dark:ring-slate-700"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/5 opacity-0 transition-opacity group-hover:opacity-100"></div>
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                  <span className="material-symbols-outlined text-3xl">{cat.icon || 'category'}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{cat.name}</h3>
                <p className="mt-1 text-xs text-slate-500">Explorar artigos</p>
              </Link>
            ))
          )}
        </div>
      </section>

      <AdPlaceholder 
        id="home_between_posts" 
        isActive={getAd('home_between_posts')?.is_active} 
        adCode={getAd('home_between_posts')?.code} 
      />

      {/* Main Content Area with Sidebar */}
      <div className="grid gap-12 lg:grid-cols-3">
        {/* Artigos em Destaque */}
        <div className="lg:col-span-2">
          <h2 className="mb-10 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Artigos Recentes</h2>
          
          <div className="space-y-8">
            {posts.length === 0 ? (
              <div className="py-20 text-center text-slate-500">Nenhum artigo encontrado.</div>
            ) : (
              posts.slice(0, 5).map((post) => (
                <article key={post.id} className="group flex flex-col gap-6 rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-100 transition-all hover:shadow-md md:flex-row dark:bg-slate-800 dark:ring-slate-700">
                  <div className="relative h-60 w-full shrink-0 overflow-hidden rounded-2xl md:h-auto md:w-64">
                    <img 
                      alt={post.title} 
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" 
                      src={post.coverImage || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=800'} 
                    />
                    <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-slate-900 backdrop-blur-sm">
                      {post.category}
                    </div>
                  </div>
                  <div className="flex flex-col justify-center py-2 pr-4">
                    <div className="mb-3 flex items-center gap-4 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">calendar_today</span> 
                        {new Date(post.createdAt).toLocaleDateString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">schedule</span> 5 min
                      </span>
                    </div>
                    <h3 className="mb-3 text-xl font-bold leading-tight text-slate-900 group-hover:text-primary dark:text-white">
                      <Link to={`/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p className="mb-6 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
                      {post.content.replace(/<[^>]*>?/gm, '').substring(0, 160)}...
                    </p>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
                          <span className="material-symbols-outlined text-xs text-primary font-bold">person</span>
                        </div>
                        <span className="text-sm font-semibold text-slate-900 dark:text-white">{post.authorName}</span>
                      </div>
                      <Link to={`/${post.slug}`} className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 text-slate-600 transition-colors group-hover:bg-primary group-hover:text-white dark:bg-slate-700 dark:text-slate-300">
                        <span className="material-symbols-outlined">arrow_forward</span>
                      </Link>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
          
          <div className="mt-10 text-center">
            <button className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-6 py-3 font-bold text-slate-700 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 cursor-pointer">
              Carregar mais artigos
              <span className="material-symbols-outlined">expand_more</span>
            </button>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-10">
          {/* Newsletter Widget */}
          <div className="rounded-3xl bg-primary p-8 text-white shadow-xl shadow-primary/20">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
              <span className="material-symbols-outlined text-3xl">mark_email_read</span>
            </div>
            <h3 className="mb-3 text-2xl font-extrabold leading-tight">Junte-se ao Clube TutoPet</h3>
            <p className="mb-6 text-primary-50 text-sm opacity-90">
              Receba dicas semanais, guias exclusivos e ofertas especiais diretamente na sua caixa de entrada.
            </p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input className="rounded-xl border-none bg-white/10 px-4 py-3 text-white placeholder:text-white/60 focus:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50" placeholder="Seu melhor e-mail" type="email" />
              <button className="rounded-xl bg-white px-4 py-3 font-bold text-primary transition-colors hover:bg-slate-50 cursor-pointer">
                Inscrever-se
              </button>
            </form>
            <p className="mt-4 text-xs opacity-70">Sem spam. Cancele quando quiser.</p>
          </div>

          {/* Popular Tags Widget */}
          <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-100 dark:bg-slate-800 dark:ring-slate-700">
            <h3 className="mb-6 text-lg font-bold text-slate-900 dark:text-white">Tópicos Populares</h3>
            <div className="flex flex-wrap gap-2">
              {['Treinamento', 'Vacinas', 'Ração Premium', 'Adoção', 'Ansiedade', 'Brinquedos', 'Higiene'].map((tag) => (
                <a key={tag} className="rounded-lg bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-primary hover:text-white dark:bg-slate-700 dark:text-slate-300" href="#">
                  #{tag}
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
    </>
  );
}
