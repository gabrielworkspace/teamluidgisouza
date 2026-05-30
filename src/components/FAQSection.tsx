"use client";

import React, { useState } from "react";
import { ChevronDown, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Como funciona a correção de exercícios via WhatsApp?",
      answer: "Esqueça os robôs de atendimento e o suporte terceirizado. Você vai filmar a sua execução durante o treino e mandar diretamente para mim. Eu vou analisar a sua biomecânica e te devolver um áudio com o ajuste cirúrgico da sua postura e carga. O detalhe que está travando a sua hipertrofia será corrigido na hora."
    },
    {
      question: "A metodologia funciona para quem treina em casa?",
      answer: "A biomecânica não se importa com onde você está, mas com a tensão aplicada no músculo. Vou desenhar um mapa de treino que extraia 100% de resultado usando apenas a estrutura que você tem disponível hoje, sem inventar exercícios de circo. O foco é hipertrofia real, mesmo na sala de casa."
    },
    {
      question: "Já tenho um histórico de dores (lombar/joelho). É seguro pra mim?",
      answer: "É exatamente por isso que você precisa sair das fichas genéricas. Treinar com dor não é sinal de esforço, é sinal de erro mecânico. O método LS foca primeiro em alinhar seus eixos e blindar suas articulações. Ajustaremos cada ângulo para você finalmente conseguir treinar pesado, mas sem sentir uma fisgada."
    },
    {
      question: "Em quanto tempo eu vou começar a ver a mudança no espelho?",
      answer: "Nas primeiras duas semanas, sua consciência corporal, força e execução já serão completamente outras. O resultado estético é uma consequência matemática de alinhar a técnica e a progressão de carga. Você vai parar de suar à toa e vai começar a construir densidade muscular de verdade."
    },
    {
      question: "Com que frequência o meu planejamento é renovado?",
      answer: "Renovar treino todo mês de forma engessada é tática de academia para prender aluno. Aqui, seu planejamento é renovado no exato momento em que o seu corpo demonstra estagnação. Eu monitoro sua progressão de carga no aplicativo e aplico um novo estímulo apenas quando sua fisiologia exige."
    }
  ];

  const handleToggle = (index: number) => {
    const isOpening = openIndex !== index;
    setOpenIndex(isOpening ? index : null);
    
    // GTM DataLayer Tracking
    if (isOpening && typeof window !== "undefined") {
      // @ts-ignore - dataLayer is injected by GTM
      window.dataLayer = window.dataLayer || [];
      // @ts-ignore
      window.dataLayer.push({
        event: "faq_click",
        question: faqs[index].question
      });
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <section id="faq" className="section faq-section">
        <div className="container faq-container">
          <div className="text-center">
            <span className="section-tag">DÚVIDAS FREQUENTES</span>
            <h2 className="section-title">O QUE VOCÊ PRECISA SABER ANTES DE ENTRAR</h2>
          </div>
          
          <div className="faq-wrapper">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={index} className={cn("faq-item", isOpen && "active")}>
                  <button 
                    className="faq-trigger" 
                    onClick={() => handleToggle(index)}
                  >
                    <span>{faq.question}</span>
                    <span className="faq-icon-arrow">
                      <ChevronDown className={cn("w-5 h-5 transition-transform", isOpen && "rotate-180")} strokeWidth={2.5} />
                    </span>
                  </button>
                  <div 
                    className="faq-answer overflow-hidden transition-all duration-300"
                    style={{ maxHeight: isOpen ? "300px" : "0" }}
                  >
                    <p className="pt-4">{faq.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA Callout */}
      <section className="final-cta-section">
        <div className="cta-overlay-glow"></div>
        <div className="container text-center relative-z">
          <span className="section-tag" style={{ color: "#ccff00", letterSpacing: "2px", fontWeight: 700, fontSize: "0.85rem", display: "inline-block", marginBottom: "1rem" }}>O SEU TEMPO ESTÁ PASSANDO</span>
          <h2 className="cta-title">VOCÊ VAI CONTINUAR RECLAMANDO DO ESPELHO OU VAI TREINAR COMIGO HOJE?</h2>
          <p className="cta-desc">
            A ficha genérica já provou que não funciona. Clique no botão, escolha o seu plano e me mande a sua primeira execução no WhatsApp. O fim do seu platô começa agora.
          </p>
          <a href="#planos" className="btn btn-primary btn-cta-big pulse-glow">
            <span>QUERO DESTRAVAR MEUS RESULTADOS AGORA</span>
            <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
          </a>
        </div>
      </section>

      {/* Micro-Footer de Autoridade */}
      <footer className="footer" style={{ padding: "40px 0", borderTop: "1px solid rgba(255,255,255,0.05)", backgroundColor: "#000" }}>
        <div className="container" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
          
          <div className="logo-icon footer-logo" style={{ marginBottom: "16px" }}>
            <span className="logo-text-l">L</span><span className="logo-text-s">S</span>
          </div>
          
          <p className="footer-slogan" style={{ color: "#a1a1aa", fontSize: "0.9rem", maxWidth: "400px", marginBottom: "24px" }}>
            A ciência da biomecânica aplicada ao fim da sua estagnação. Resultados reais, sem atalhos.
          </p>
          
          <div style={{ color: "#71717A", fontSize: "0.8rem", marginBottom: "32px", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px" }}>
            <a href="#" style={{ color: "#71717A", textDecoration: "none" }}>Termos de Uso</a>
            <span>|</span>
            <a href="#" style={{ color: "#71717A", textDecoration: "none" }}>Políticas de Privacidade</a>
            <span>|</span>
            <span>Contato: suporte@teamluidgisouza.com.br</span>
          </div>
          
          <p style={{ color: "#52525b", fontSize: "0.75rem", letterSpacing: "0.05em" }}>
            © 2026 Luidgi Souza. Fichas genéricas não são bem-vindas aqui.
          </p>
          
        </div>
      </footer>
    </>
  );
}
