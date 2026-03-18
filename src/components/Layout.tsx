import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import SyncStatus from './SyncStatus';
import { BlogService } from '../services/blogService';
import AdPlaceholder from './AdPlaceholder';
import HeadScripts from './HeadScripts';
import CookieConsent from './CookieConsent';

export default function Layout() {
  const location = useLocation();
  const [categories, setCategories] = useState<any[]>([]);
  const [pages, setPages] = useState<any[]>([]);
  const [ads, setAds] = useState<any[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    BlogService.getCategories().then(data => {
      if (data) setCategories(data);
    });
    BlogService.getPages().then(data => {
      if (data) setPages(data);
    });
    BlogService.getAds().then(data => {
      if (data) setAds(data);
    });
  }, []);

  // Fechar menu ao mudar de rota
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const getAd = (locationId: string) => ads.find(a => a.location_id === locationId);

  const navLinks = [
    { name: 'Início', path: '/' },
    { name: 'Guias', path: '/' },
    { name: 'Artigos', path: '/artigo' },
    ...pages.filter(p => p.show_in_header).map(p => ({ name: p.title, path: `/${p.slug}` })),
    { name: 'Sobre Nós', path: '/sobre' },
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col font-display">
      <HeadScripts />
      <CookieConsent />
      <header className="sticky top-0 z-[60] w-full border-b border-primary/10 bg-background-light/80 backdrop-blur-md dark:bg-background-dark/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <div className="flex items-center gap-10">
            <Link to="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white">
                <span className="material-symbols-outlined">pets</span>
              </div>
              <h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">TutoPet</h2>
            </Link>
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link, idx) => (
                <Link 
                  key={idx}
                  to={link.path} 
                  className={`text-sm font-semibold hover:text-primary transition-colors ${location.pathname === link.path ? 'text-primary border-b-2 border-primary' : 'text-slate-700 dark:text-slate-300'}`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center rounded-xl bg-primary/10 px-3 py-2">
              <span className="material-symbols-outlined text-primary text-xl">search</span>
              <input className="border-none bg-transparent focus:ring-0 text-sm placeholder:text-slate-500 w-48 outline-none" placeholder="Buscar no blog..." type="text" />
            </div>

            {/* Hamburger Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 md:hidden dark:bg-slate-800 dark:text-slate-400"
            >
              <span className="material-symbols-outlined">
                {isMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden bg-white border-b border-slate-100 dark:bg-slate-900 dark:border-slate-800 md:hidden"
            >
              <div className="flex flex-col p-6 gap-4">
                {navLinks.map((link, idx) => (
                  <Link 
                    key={idx}
                    to={link.path}
                    className={`flex items-center justify-between rounded-2xl p-4 text-lg font-bold transition-all ${
                      location.pathname === link.path 
                        ? 'bg-primary text-white' 
                        : 'bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {link.name}
                    <span className="material-symbols-outlined font-normal">chevron_right</span>
                  </Link>
                ))}
                
                {/* Search in Mobile Menu */}
                <div className="mt-4 flex items-center rounded-2xl bg-slate-100 px-4 py-3 dark:bg-slate-800">
                  <span className="material-symbols-outlined text-slate-400 mr-2">search</span>
                  <input className="w-full border-none bg-transparent text-slate-900 outline-none placeholder:text-slate-500 dark:text-white" placeholder="Buscar no TutoPet..." type="text" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      
      <AdPlaceholder 
        id="header_top" 
        className="max-w-7xl mx-auto px-6"
        isActive={getAd('header_top')?.is_active} 
        adCode={getAd('header_top')?.code} 
      />

      <main className="flex-1 flex flex-col">
        <Outlet />
        <SyncStatus />
      </main>

      <footer className="mt-20 border-t border-primary/10 bg-white pt-16 pb-8 dark:bg-background-dark">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <AdPlaceholder 
            id="footer_top" 
            isActive={getAd('footer_top')?.is_active} 
            adCode={getAd('footer_top')?.code} 
          />
          <div className="grid gap-12 lg:grid-cols-4">
            <div className="col-span-1 lg:col-span-1">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
                  <span className="material-symbols-outlined text-lg">pets</span>
                </div>
                <h2 className="text-lg font-bold tracking-tight">TutoPet</h2>
              </div>
              <p className="mb-6 text-sm text-slate-600 dark:text-slate-400">
                Dedicados a fornecer as melhores informações para que você e seu pet tenham uma vida longa e feliz juntos.
              </p>
              <div className="flex gap-4">
                <a className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-primary hover:text-white transition-colors dark:bg-slate-800" href="#">
                  <span className="material-symbols-outlined">share</span>
                </a>
                <a className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-primary hover:text-white transition-colors dark:bg-slate-800" href="#">
                  <span className="material-symbols-outlined">public</span>
                </a>
                <a className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-primary hover:text-white transition-colors dark:bg-slate-800" href="#">
                  <span className="material-symbols-outlined">alternate_email</span>
                </a>
              </div>
            </div>
            <div>
              <h4 className="mb-6 text-sm font-bold uppercase tracking-widest text-primary">Categorias</h4>
              <ul className="space-y-4 text-sm text-slate-600 dark:text-slate-400">
                {categories.slice(0, 5).map(cat => (
                  <li key={cat.id}>
                    <Link className="hover:text-primary" to={`/${cat.slug}`}>{cat.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-6 text-sm font-bold uppercase tracking-widest text-primary">Sobre</h4>
              <ul className="space-y-4 text-sm text-slate-600 dark:text-slate-400">
                <li><Link className="hover:text-primary" to="/sobre">Nossa História</Link></li>
                <li><Link className="hover:text-primary" to="/contato">Fale Conosco</Link></li>
                {pages.filter(p => p.show_in_footer).map(page => (
                  <li key={page.id}>
                    <Link className="hover:text-primary" to={`/${page.slug}`}>{page.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-6 text-sm font-bold uppercase tracking-widest text-primary">Transparência</h4>
              <ul className="space-y-4 text-sm text-slate-600 dark:text-slate-400">
                <li><Link className="hover:text-primary" to="/politica-de-privacidade">Privacidade</Link></li>
                <li><Link className="hover:text-primary" to="/termos-de-uso">Termos de Uso</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-16 border-t border-slate-100 pt-8 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-500">
            <p>© 2024 TutoPet. Todos os direitos reservados. Feito com amor para pets.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
