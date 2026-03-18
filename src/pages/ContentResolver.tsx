import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BlogService } from '../services/blogService';
import Article from './Article';
import Category from './Category';
import DynamicPage from './DynamicPage';

export default function ContentResolver() {
  const { slug } = useParams();
  const [resolution, setResolution] = useState<{ type: 'article' | 'page' | 'category'; data: any } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const resolve = async () => {
      if (!slug) return;
      setLoading(true);
      const result = await BlogService.resolveSlug(slug);
      setResolution(result);
      setLoading(false);
    };
    resolve();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <span className="material-symbols-outlined animate-spin text-4xl text-primary">sync</span>
      </div>
    );
  }

  if (!resolution) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-20 text-center">
        <h1 className="text-3xl font-bold">Conteúdo não encontrado</h1>
        <p className="mt-4 text-slate-600">Não conseguimos encontrar nada no endereço: /{slug}</p>
        <Link to="/" className="mt-6 inline-block rounded-xl bg-primary px-6 py-3 font-bold text-white">Voltar para o Início</Link>
      </div>
    );
  }

  // Renderizar o componente correto com base no tipo resolvido
  switch (resolution.type) {
    case 'article':
      return <Article resolvedPost={resolution.data} />;
    case 'page':
      return <DynamicPage resolvedPage={resolution.data} />;
    case 'category':
      return <Category resolvedCategory={resolution.data} />;
    default:
      return null;
  }
}
