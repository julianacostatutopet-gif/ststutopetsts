import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BlogService } from '../services/blogService';
import SEO from '../components/SEO';
import AdPlaceholder from '../components/AdPlaceholder';

export default function Article({ resolvedPost }: { resolvedPost?: any }) {
  const { slug } = useParams();
  const [post, setPost] = useState<any>(resolvedPost || null);
  const [ads, setAds] = useState<any[]>([]);
  const [loading, setLoading] = useState(!resolvedPost);

  useEffect(() => {
    const fetchData = async () => {
      if (resolvedPost) {
        const adsData = await BlogService.getAds();
        if (adsData) setAds(adsData);
        BlogService.incrementView(resolvedPost.slug);
        setLoading(false);
        return;
      }
      if (!slug) return;
      setLoading(true);
      const [currentPost, adsData] = await Promise.all([
        BlogService.getPostBySlug(slug),
        BlogService.getAds()
      ]);
      if (currentPost) {
        setPost(currentPost);
        // Incrementar visualização de forma assíncrona
        BlogService.incrementView(currentPost.slug);
      }
      if (adsData) setAds(adsData);
      setLoading(false);
    };
    fetchData();
  }, [slug, resolvedPost]);

  const getAd = (locationId: string) => ads.find(a => a.location_id === locationId);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <span className="material-symbols-outlined animate-spin text-4xl text-primary">sync</span>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-20 text-center">
        <h1 className="text-3xl font-bold">Artigo não encontrado</h1>
        <Link to="/" className="mt-4 inline-block text-primary font-bold">Voltar para o Início</Link>
      </div>
    );
  }

  const breadcrumbData = [
    { name: 'Início', item: '/' },
    { name: post.category, item: `/${post.category?.toLowerCase() || ''}` },
    { name: post.title, item: `/${post.slug}` }
  ];

  return (
    <>
      <SEO 
        title={`${post.title} - TutoPet`}
        description={post.excerpt || post.content.substring(0, 160)}
        type="article"
        articleData={{
          headline: post.title,
          image: post.coverImage || '',
          datePublished: post.createdAt,
          dateModified: post.updatedAt || post.createdAt,
          authorName: post.authorName,
          content: post.content,
          url: window.location.href
        }}
        breadcrumbData={breadcrumbData}
      />

      <article className="mx-auto max-w-4xl px-6 py-12 lg:px-10">
        {/* Breadcrumbs */}
        <nav className="mb-8 flex items-center gap-2 text-sm text-slate-500">
          <Link to="/" className="hover:text-primary">Início</Link>
          <span className="material-symbols-outlined text-sm">chevron_right</span>
          <Link to={`/${post.category?.toLowerCase() || ''}`} className="hover:text-primary">{post.category}</Link>
          <span className="material-symbols-outlined text-sm">chevron_right</span>
          <span className="text-slate-900 dark:text-slate-300 truncate max-w-xs">{post.title}</span>
        </nav>

        {/* Article Header */}
        <header className="mb-12 text-center">
          <div className="mb-6 flex items-center justify-center gap-4">
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">{post.category}</span>
            <span className="flex items-center gap-1 text-sm text-slate-500"><span className="material-symbols-outlined text-sm">schedule</span> 5 min de leitura</span>
          </div>
          <h1 className="mb-8 text-4xl font-extrabold leading-tight text-slate-900 md:text-5xl lg:text-6xl dark:text-white">
            {post.title}
          </h1>
          
          <div className="flex items-center justify-center gap-6">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden">
                <span className="material-symbols-outlined text-primary">person</span>
              </div>
              <div className="text-left">
                <p className="font-bold text-slate-900 dark:text-white">{post.authorName}</p>
                <p className="text-xs text-slate-500">Equipe TutoPet</p>
              </div>
            </div>
            <div className="h-8 w-px bg-slate-200 dark:bg-slate-700"></div>
            <div className="text-left">
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                Publicado em {new Date(post.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        {post.coverImage && (
          <div className="mb-16 overflow-hidden rounded-3xl shadow-xl aspect-video">
            <img alt={post.title} className="w-full h-full object-cover" src={post.coverImage} />
          </div>
        )}

        {/* Article Content Area */}
        <div className="mb-8">
          <AdPlaceholder 
            id="article_top" 
            isActive={getAd('article_top')?.is_active} 
            adCode={getAd('article_top')?.code} 
          />
        </div>

        <div 
          className="blog-content mx-auto"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <div className="mt-8">
          <AdPlaceholder 
            id="article_bottom" 
            isActive={getAd('article_bottom')?.is_active} 
            adCode={getAd('article_bottom')?.code} 
          />
        </div>

        {/* Share & Tags Section */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-y border-slate-100 py-8 md:flex-row dark:border-slate-800">
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-slate-900 dark:text-white">Compartilhe este artigo:</span>
            <div className="flex gap-2">
              <button className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-blue-600 hover:text-white dark:bg-slate-800 dark:text-slate-400 cursor-pointer">
                <span className="material-symbols-outlined text-sm">share</span>
              </button>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {post.tags && post.tags.length > 0 ? (
              post.tags.map((tag: string, index: number) => (
                <span key={index} className="rounded-lg bg-slate-100 px-3 py-1 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                  #{tag}
                </span>
              ))
            ) : (
              <span className="rounded-lg bg-slate-100 px-3 py-1 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                #{post.category}
              </span>
            )}
          </div>
        </div>
      </article>
    </>
  );
}
