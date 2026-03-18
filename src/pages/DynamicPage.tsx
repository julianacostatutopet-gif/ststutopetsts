import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BlogService } from '../services/blogService';
import SEO from '../components/SEO';

export default function DynamicPage({ resolvedPage }: { resolvedPage?: any }) {
  const { slug } = useParams();
  const [page, setPage] = useState<any>(resolvedPage || null);
  const [loading, setLoading] = useState(!resolvedPage);

  useEffect(() => {
    const fetchPageData = async () => {
      if (resolvedPage) {
        setLoading(false);
        return;
      }
      setLoading(true);
      const allPages = await BlogService.getPages();
      const foundPage = allPages?.find((p: any) => p.slug === slug);
      if (foundPage) setPage(foundPage);
      setLoading(false);
    };
    fetchPageData();
  }, [slug, resolvedPage]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <span className="material-symbols-outlined animate-spin text-4xl text-primary">sync</span>
      </div>
    );
  }

  if (!page) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-20 text-center">
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Página não encontrada</h1>
        <p className="text-slate-600 dark:text-slate-400 mb-8">O conteúdo que você está procurando não existe ou foi movido.</p>
        <Link to="/" className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-3 font-bold text-white shadow-lg shadow-primary/20">
          Voltar para Home
        </Link>
      </div>
    );
  }

  return (
    <>
      <SEO 
        title={`${page.title} - TutoPet`}
        description={page.content.replace(/<[^>]*>?/gm, '').substring(0, 160)}
      />
      <div className="mx-auto max-w-4xl px-6 py-12 lg:px-10">
        <header className="mb-12 border-b border-slate-100 dark:border-slate-800 pb-8">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl dark:text-white">
            {page.title}
          </h1>
        </header>

        <div 
          className="blog-content max-w-none"
          dangerouslySetInnerHTML={{ __html: page.content }}
        />
      </div>
    </>
  );
}
