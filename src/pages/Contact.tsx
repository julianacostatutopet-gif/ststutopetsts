import React from 'react';
import SEO from '../components/SEO';

export default function Contact() {
  return (
    <>
      <SEO 
        title="Contato - TutoPet"
        description="Entre em contato com a equipe do TutoPet para dúvidas, sugestões ou parcerias."
      />
    <div className="mx-auto max-w-4xl px-6 py-12 lg:px-10">
      <div className="text-center mb-16">
        <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-slate-900 md:text-5xl dark:text-white">
          Entre em Contato
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Tem alguma dúvida, sugestão ou quer apenas dizer um oi? Estamos aqui para ouvir você.
        </p>
      </div>

      <div className="grid gap-12 lg:grid-cols-2">
        {/* Contact Info */}
        <div className="space-y-8">
          <div className="flex gap-6 items-start p-6 rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 dark:bg-slate-800 dark:ring-slate-700">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <span className="material-symbols-outlined">mail</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">E-mail</h3>
              <p className="text-slate-600 dark:text-slate-400">contato@tutopet.com.br</p>
              <p className="text-slate-600 dark:text-slate-400">suporte@tutopet.com.br</p>
            </div>
          </div>

          <div className="flex gap-6 items-start p-6 rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 dark:bg-slate-800 dark:ring-slate-700">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <span className="material-symbols-outlined">share</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Redes Sociais</h3>
              <p className="text-slate-600 dark:text-slate-400">@tutopet_oficial</p>
              <div className="mt-2 flex gap-3">
                {/* Social icons placeholders */}
                <div className="h-8 w-8 rounded-lg bg-slate-100 dark:bg-slate-700"></div>
                <div className="h-8 w-8 rounded-lg bg-slate-100 dark:bg-slate-700"></div>
                <div className="h-8 w-8 rounded-lg bg-slate-100 dark:bg-slate-700"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="rounded-3xl bg-white p-8 shadow-xl ring-1 ring-slate-100 dark:bg-slate-800 dark:ring-slate-700">
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-bold text-slate-900 dark:text-white mb-2" htmlFor="name">Nome</label>
              <input 
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary dark:border-slate-700 dark:bg-slate-900 dark:text-white" 
                id="name"
                placeholder="Seu nome"
                type="text" 
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-900 dark:text-white mb-2" htmlFor="email">E-mail</label>
              <input 
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary dark:border-slate-700 dark:bg-slate-900 dark:text-white" 
                id="email"
                placeholder="seu@email.com"
                type="email" 
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-900 dark:text-white mb-2" htmlFor="message">Mensagem</label>
              <textarea 
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary dark:border-slate-700 dark:bg-slate-900 dark:text-white" 
                id="message"
                placeholder="Como podemos ajudar?"
                rows={4}
              ></textarea>
            </div>
            <button className="w-full rounded-xl bg-primary py-4 font-bold text-white shadow-lg shadow-primary/30 transition-all hover:bg-primary/90 hover:scale-[1.02] active:scale-[0.98] cursor-pointer">
              Enviar Mensagem
            </button>
          </form>
        </div>
      </div>
    </div>
    </>
  );
}
