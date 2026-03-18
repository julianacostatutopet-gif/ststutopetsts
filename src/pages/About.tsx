import React from 'react';
import SEO from '../components/SEO';

export default function About() {
  return (
    <>
      <SEO 
        title="Sobre Nós - TutoPet"
        description="Conheça a equipe por trás do TutoPet e nossa missão de tornar a vida dos animais de estimação mais feliz e saudável."
      />
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
      {/* Hero Section */}
      <section className="mb-24 text-center">
        <div className="mx-auto max-w-3xl">
          <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl lg:text-6xl dark:text-white">
            Nossa missão é tornar a vida dos pets <span className="text-primary">mais feliz</span>.
          </h1>
          <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            Acreditamos que a informação de qualidade é a base para um relacionamento saudável e duradouro entre humanos e seus animais de estimação. O TutoPet nasceu da paixão por cuidar e educar.
          </p>
        </div>
      </section>

      {/* Values/Features */}
      <section className="mb-24 grid gap-8 md:grid-cols-3">
        <div className="rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-100 dark:bg-slate-800 dark:ring-slate-700">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
            <span className="material-symbols-outlined text-3xl">verified</span>
          </div>
          <h3 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">Conteúdo Revisado</h3>
          <p className="text-slate-600 dark:text-slate-400">
            Todos os nossos artigos médicos e comportamentais são revisados por veterinários certificados.
          </p>
        </div>
        <div className="rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-100 dark:bg-slate-800 dark:ring-slate-700">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-green-600">
            <span className="material-symbols-outlined text-3xl">favorite</span>
          </div>
          <h3 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">Foco no Bem-estar</h3>
          <p className="text-slate-600 dark:text-slate-400">
            Promovemos o reforço positivo e práticas que respeitam a natureza e os limites de cada animal.
          </p>
        </div>
        <div className="rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-100 dark:bg-slate-800 dark:ring-slate-700">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
            <span className="material-symbols-outlined text-3xl">forum</span>
          </div>
          <h3 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">Comunidade Ativa</h3>
          <p className="text-slate-600 dark:text-slate-400">
            Um espaço seguro para tutores compartilharem experiências, dúvidas e conquistas.
          </p>
        </div>
      </section>

      {/* Team Section */}
      <section className="mb-24">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Conheça Nossa Equipe</h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">Especialistas apaixonados por animais trabalhando para trazer o melhor conteúdo.</p>
        </div>
        
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Team Member 1 */}
          <div className="group text-center">
            <div className="mx-auto mb-4 h-40 w-40 overflow-hidden rounded-full ring-4 ring-slate-50 dark:ring-slate-800">
              <img alt="Dra. Ana Silva" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Dra. Ana Silva</h3>
            <p className="text-sm font-medium text-primary">Veterinária Chefe</p>
          </div>
          
          {/* Team Member 2 */}
          <div className="group text-center">
            <div className="mx-auto mb-4 h-40 w-40 overflow-hidden rounded-full ring-4 ring-slate-50 dark:ring-slate-800">
              <img alt="Carlos Mendes" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Carlos Mendes</h3>
            <p className="text-sm font-medium text-primary">Especialista em Comportamento</p>
          </div>

          {/* Team Member 3 */}
          <div className="group text-center">
            <div className="mx-auto mb-4 h-40 w-40 overflow-hidden rounded-full ring-4 ring-slate-50 dark:ring-slate-800">
              <img alt="Marina Costa" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Marina Costa</h3>
            <p className="text-sm font-medium text-primary">Editora de Conteúdo</p>
          </div>

          {/* Team Member 4 */}
          <div className="group text-center">
            <div className="mx-auto mb-4 h-40 w-40 overflow-hidden rounded-full ring-4 ring-slate-50 dark:ring-slate-800">
              <img alt="Roberto Alves" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Roberto Alves</h3>
            <p className="text-sm font-medium text-primary">Nutricionista Pet</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="rounded-3xl bg-primary p-10 text-center text-white shadow-xl md:p-16">
        <h2 className="mb-6 text-3xl font-extrabold">Junte-se a milhares de tutores felizes</h2>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-primary-50 opacity-90">
          Nossa comunidade está crescendo a cada dia. Faça parte do TutoPet e receba os melhores conteúdos para o seu melhor amigo.
        </p>
        <button className="rounded-xl bg-white px-8 py-4 font-bold text-primary transition-colors hover:bg-slate-50 shadow-lg cursor-pointer">
          Inscrever-se Gratuitamente
        </button>
      </section>
    </div>
    </>
  );
}
