import React from "react";
import { Trophy } from "lucide-react";

export function PricingSection() {
  return (
    <section id="planos" className="section planos-section">
      <div className="container">
        <div className="text-center">
          <span className="section-tag">A HORA DE EXECUTAR</span>
          <h2 className="section-title">ESCOLHA O SEU NÍVEL DE COMPROMETIMENTO.</h2>
          <p className="section-subtitle">
            As vagas são estritamente limitadas para garantir que eu mesmo avalie os seus vídeos. Selecione o plano abaixo e vamos começar a alinhar o seu treino hoje.
          </p>
        </div>

        <div className="pricing-grid">
          {/* Plan 1: Mensal */}
          <div className="price-card" data-plan="mensal">
            <div className="price-card-header">
              <h3 className="plan-name">O CHOQUE INICIAL</h3>
              <p className="plan-subtitle">Para quem precisa destravar resultados rápidos em 30 dias.</p>
            </div>
            <div className="price-container">
              <span className="price-currency">R$</span>
              <span className="price-value">120</span>
              <span className="price-period">/mês</span>
            </div>
            <p className="plan-total-info">Sem fidelidade. Livre para cancelar quando desejar.</p>
            <ul className="plan-features">
              <li>
                <svg className="check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 5 12"></polyline></svg>
                <span>Mapeamento Físico e Anamnese</span>
              </li>
              <li>
                <svg className="check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 5 12"></polyline></svg>
                <span>Treino no App Premium</span>
              </li>
              <li>
                <svg className="check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 5 12"></polyline></svg>
                <span>Vídeos Guiados em Alta Definição</span>
              </li>
              <li>
                <svg className="check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 5 12"></polyline></svg>
                <span>Análise de Postura por Vídeo com Luidgi</span>
              </li>
              <li>
                <svg className="check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 5 12"></polyline></svg>
                <span>Suporte via WhatsApp</span>
              </li>
            </ul>
            <div className="price-card-footer">
              <a href="https://wa.me/5511999999999?text=Ol%C3%A1%20Luidgi!%20Tenho%20interesse%20em%20entrar%20para%20o%20seu%20time%20de%20alunos.%0A%0A%F0%9F%93%A6%20Gostaria%20de%20contratar%20a%20Consultoria%20Online%20no%20*Plano%20Mensal*.%0A%0AQuais%20s%C3%A3o%20os%20pr%C3%B3ximos%20passos%20de%20avalia%C3%A7%C3%A3o%20e%20anamnese%3F" target="_blank" rel="noreferrer" className="btn btn-card-cta w-100 whatsapp-trigger">ASSUMIR O CONTROLE AGORA</a>
            </div>
          </div>

          {/* Plan 2: Trimestral (Destaque) */}
          <div className="price-card best-seller" data-plan="trimestral">
            <div className="best-seller-badge flex items-center justify-center gap-2">
              <Trophy className="w-[18px] h-[18px]" strokeWidth={2.5} /> O MAIS ESCOLHIDO
            </div>
            <div className="price-card-header">
              <h3 className="plan-name text-neon">A VIRADA DE CHAVE</h3>
              <p className="plan-subtitle">90 dias. O ciclo fisiológico exato para construir massa e consolidar a técnica.</p>
            </div>
            <div className="price-container">
              <span className="price-currency">R$</span>
              <span className="price-value">99</span>
              <span className="price-period">/mês</span>
            </div>
            <p className="plan-total-info">12x de R$ 29,90 ou R$ 297 à vista</p>
            <ul className="plan-features">
              <li>
                <svg className="check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 5 12"></polyline></svg>
                <span><strong>Toda a Base do Plano Mensal Inclusa</strong></span>
              </li>
              <li>
                <svg className="check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 5 12"></polyline></svg>
                <span>Análise Contínua de Postura por Vídeo</span>
              </li>
              <li>
                <svg className="check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 5 12"></polyline></svg>
                <span>Renovação Total a cada 45 dias</span>
              </li>
              <li>
                <svg className="check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 5 12"></polyline></svg>
                <span>Feedback de Execução Direto</span>
              </li>
            </ul>
            <div className="price-card-footer">
              <a href="https://wa.me/5511999999999?text=Ol%C3%A1%20Luidgi!%20Tenho%20interesse%20em%20entrar%20para%20o%20seu%20time%20de%20alunos.%0A%0A%F0%9F%93%A6%20Gostaria%20de%20contratar%20a%20Consultoria%20Online%20no%20*Plano%20Trimestral%20(Recomendado)*.%0A%0AQuais%20s%C3%A3o%20os%20pr%C3%B3ximos%20passos%20de%20avalia%C3%A7%C3%A3o%20e%20anamnese%3F" target="_blank" rel="noreferrer" className="btn btn-primary w-100 whatsapp-trigger">GARANTIR MINHA VAGA VIP</a>
            </div>
          </div>

          {/* Plan 3: Semestral */}
          <div className="price-card" data-plan="semestral">
            <div className="price-card-header">
              <h3 className="plan-name">DOMÍNIO TOTAL</h3>
              <p className="plan-subtitle">6 meses de periodização agressiva para mudar seu biotipo de vez.</p>
            </div>
            <div className="price-container">
              <span className="price-currency">R$</span>
              <span className="price-value">85</span>
              <span className="price-period">/mês</span>
            </div>
            <p className="plan-total-info">12x de R$ 51,00 ou R$ 510 à vista</p>
            <ul className="plan-features">
              <li>
                <svg className="check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 5 12"></polyline></svg>
                <span><strong>Todos os Benefícios do Trimestral</strong></span>
              </li>
              <li>
                <svg className="check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 5 12"></polyline></svg>
                <span>Análise Constante de Execução em Vídeo</span>
              </li>
              <li>
                <svg className="check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 5 12"></polyline></svg>
                <span>Periodização Avançada (Longo Prazo)</span>
              </li>
              <li>
                <svg className="check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 5 12"></polyline></svg>
                <span>Estratégias Dinâmicas de Cardio</span>
              </li>
              <li>
                <svg className="check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 5 12"></polyline></svg>
                <span>Avaliação Contínua de Evolução</span>
              </li>
            </ul>
            <div className="price-card-footer">
              <a href="https://wa.me/5511999999999?text=Ol%C3%A1%20Luidgi!%20Tenho%20interesse%20em%20entrar%20para%20o%20seu%20time%20de%20alunos.%0A%0A%F0%9F%93%A6%20Gostaria%20de%20contratar%20a%20Consultoria%20Online%20no%20*Plano%20Semestral*.%0A%0AQuais%20s%C3%A3o%20os%20pr%C3%B3ximos%20passos%20de%20avalia%C3%A7%C3%A3o%20e%20anamnese%3F" target="_blank" rel="noreferrer" className="btn btn-card-cta w-100 whatsapp-trigger">INICIAR MINHA MUDANÇA REAL</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
