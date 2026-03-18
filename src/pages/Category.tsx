import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BlogService } from '../services/blogService';
import SEO from '../components/SEO';

export default function Category({ resolvedCategory }: { resolvedCategory?: any }) {
  const { slug } = useParams();
  const [category, setCategory] = useState<any>(resolvedCategory || null);
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(!resolvedCategory);

  useEffect(() => {
    const fetchData = async () => {
      if (resolvedCategory) {
        const allPosts = await BlogService.getPosts();
        const filteredPosts = allPosts?.filter((p: any) => p.category === resolvedCategory.name);
        setPosts(filteredPosts || []);
        setLoading(false);
        return;
      }
      setLoading(true);
      const cats = await BlogService.getCategories();
      const currentCat = cats?.find((c: any) => c.slug === slug);
      
      if (currentCat) {
        setCategory(currentCat);
        const allPosts = await BlogService.getPosts();
        const filteredPosts = allPosts?.filter((p: any) => p.category === currentCat.name);
        setPosts(filteredPosts || []);
      }
      setLoading(false);
    };
    fetchData();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <span className="material-symbols-outlined animate-spin text-4xl text-primary">sync</span>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-20 text-center">
        <h1 className="text-3xl font-bold">Categoria não encontrada</h1>
        <Link to="/" className="mt-4 inline-block text-primary font-bold">Voltar para o Início</Link>
      </div>
    );
  }

  return (
    <>
      <SEO 
        title={`${category.name} - Guias e Dicas - TutoPet`}
        description={`Explore todos os nossos artigos sobre ${category.name.toLowerCase()} e aprenda a cuidar melhor do seu pet.`}
        type="category"
        breadcrumbData={[
          { name: 'Início', item: '/' },
          { name: category.name, item: `/${category.slug}` }
        ]}
      />
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
      {/* Category Header */}
      <div className="mb-12 rounded-3xl bg-slate-900 p-8 text-white md:p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="absolute right-0 top-0 h-full w-full transform translate-x-1/4 -translate-y-1/4">
            <path fill="#f49d25" d="M45.7,-76.4C58.9,-69.3,69.1,-55.3,76.8,-40.5C84.5,-25.7,89.7,-10.1,88.4,5C87.1,20.1,79.3,34.7,69.5,47.1C59.7,59.5,47.9,69.7,34.2,76.5C20.5,83.3,4.9,86.7,-10.1,85.2C-25.1,83.7,-39.5,77.3,-51.7,67.8C-63.9,58.3,-73.9,45.7,-80.7,31.2C-87.5,16.7,-91.1,0.3,-88.2,-14.8C-85.3,-29.9,-75.9,-43.7,-64.1,-53.4C-52.3,-63.1,-38.1,-68.7,-24.3,-72.6C-10.5,-76.5,2.9,-78.7,16.6,-78.1C30.3,-77.5,44,-74.1,45.7,-76.4Z" transform="translate(100 100)" />
          </svg>
        </div>
        
        <div className="relative z-10 max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-medium backdrop-blur-sm">
            <span className="material-symbols-outlined text-primary">{category.icon || 'category'}</span>
            <span>Categoria</span>
          </div>
          <h1 className="mb-4 text-4xl font-extrabold md:text-5xl lg:text-6xl">{category.name}</h1>
          <p className="mb-8 text-lg text-slate-300">
            Tudo o que você precisa saber sobre {category.name.toLowerCase()} para garantir o melhor para o seu pet.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-sm text-slate-400">{posts.length} artigos publicados</span>
          </div>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-4">
        {/* Sidebar Filters - Simplified for now */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100 dark:bg-slate-800 dark:ring-slate-700">
            <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
              <span className="material-symbols-outlined">auto_awesome</span> TutoPet
            </h3>
            <p className="text-sm text-slate-500 mb-6">Explore nossos guias e torne-se o melhor tutor para o seu amigo.</p>
            
            <Link 
              to="/" 
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
            >
              <span className="material-symbols-outlined text-sm">arrow_back</span>
              Voltar ao Início
            </Link>
          </div>
        </div>

        {/* Article Grid */}
        <div className="lg:col-span-3">
          {posts.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-slate-500">Ainda não há artigos nesta categoria.</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {posts.map((post) => (
                <article key={post.id} className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 transition-all hover:shadow-md dark:bg-slate-800 dark:ring-slate-700">
                  <div className="relative h-48 w-full overflow-hidden">
                    <img alt={post.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" src={post.coverImage || 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=800'} />
                    <div className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-slate-900 backdrop-blur-sm">{post.category}</div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-3 flex items-center gap-4 text-xs text-slate-500">
                      <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">calendar_today</span> {new Date(post.createdAt).toLocaleDateString()}</span>
                      <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">schedule</span> 5 min</span>
                    </div>
                    <h3 className="mb-3 text-xl font-bold leading-tight text-slate-900 group-hover:text-primary dark:text-white">
                      <Link to={`/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p className="mb-6 flex-1 text-sm text-slate-600 dark:text-slate-400 line-clamp-3">
                      {post.content.replace(/<[^>]*>?/gm, '').substring(0, 150)}...
                    </p>
                    <div className="flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-700">
                      <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center">
                          <span className="material-symbols-outlined text-xs text-primary font-bold">person</span>
                        </div>
                        <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{post.authorName}</span>
                      </div>
                      <Link to={`/${post.slug}`} className="text-sm font-bold text-primary hover:underline">Ler mais</Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
    </>
  );
}
