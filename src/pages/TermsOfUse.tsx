import React from 'react';
import SEO from '../components/SEO';

export default function TermsOfUse() {
  return (
    <>
      <SEO 
        title="Termos de Uso - TutoPet"
        description="Leia os termos de serviço do TutoPet para entender as regras de uso do nosso site e conteúdos."
      />
    <div className="mx-auto max-w-4xl px-6 py-12 lg:px-10">
      <h1 className="mb-8 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl dark:text-white">
        Termos de Uso
      </h1>
      
      <div className="prose prose-slate max-w-none dark:prose-invert">
        <h2>1. Termos</h2>
        <p>Ao acessar ao site TutoPet, concorda em cumprir estes termos de serviço, todas as leis e regulamentos aplicáveis e concorda que é responsável pelo cumprimento de todas as leis locais aplicáveis. Se você não concordar com algum destes termos, está proibido de usar ou acessar este site.</p>
        
        <h2>2. Licença de Uso</h2>
        <p>É concedida permissão para baixar temporariamente uma cópia dos materiais (informações ou software) no site TutoPet, apenas para visualização transitória pessoal e não comercial. Esta é a concessão de uma licença, não uma transferência de título e, sob esta licença, você não pode:</p>
        <ul>
          <li>modificar ou copiar os materiais;</li>
          <li>usar os materiais para qualquer finalidade comercial ou para exibição pública (comercial ou não comercial);</li>
          <li>tentar descompilar ou fazer engenharia reversa de qualquer software contido no site TutoPet;</li>
          <li>remover quaisquer direitos autorais ou outras notações de propriedade dos materiais; ou</li>
          <li>transferir os materiais para outra pessoa ou 'espelhe' os materiais em qualquer outro servidor.</li>
        </ul>
        
        <h2>3. Isenção de Responsabilidade</h2>
        <p>O conteúdo do TutoPet é fornecido apenas para fins informativos. Embora nos esforcemos para manter as informações atualizadas e corretas, não garantimos a integridade ou precisão das informações fornecidas. O site não substitui o conselho profissional de um veterinário qualificado.</p>
        
        <h2>4. Limitações</h2>
        <p>Em nenhum caso o TutoPet ou seus fornecedores serão responsáveis por quaisquer danos decorrentes do uso ou da incapacidade de usar os materiais em TutoPet, mesmo que o TutoPet tenha sido notificado oralmente ou por escrito da possibilidade de tais danos.</p>
        
        <h2>5. Precisão dos materiais</h2>
        <p>Os materiais exibidos no site do TutoPet podem incluir erros técnicos, tipográficos ou fotográficos. TutoPet não garante que qualquer material em seu site seja preciso, completo ou atual. TutoPet pode fazer alterações nos materiais contidos em seu site a qualquer momento, sem aviso prévio.</p>
        
        <h2>6. Links</h2>
        <p>O TutoPet não analisou todos os sites vinculados ao seu site e não é responsável pelo conteúdo de nenhum site vinculado. A inclusão de qualquer link não implica endosso por TutoPet do site. O uso de qualquer site vinculado é por conta e risco do usuário.</p>
        
        <p>Estes termos de serviço são atualizados periodicamente e o uso continuado do site constitui aceitação de quaisquer alterações.</p>
      </div>
    </div>
    </>
  );
}
