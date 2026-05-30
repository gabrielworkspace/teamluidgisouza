"use client";

import React, { useEffect, useState, useRef } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { useInView } from "framer-motion";

export function MethodSection() {
  const [chatStep, setChatStep] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    // Simple sequence for chat animation
    const timer1 = setTimeout(() => setChatStep(1), 500); // show student
    const timer2 = setTimeout(() => setChatStep(2), 1500); // show typing
    const timer3 = setTimeout(() => setChatStep(3), 3500); // hide typing, show coach
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [isInView]);

  return (
    <section id="metodo" ref={sectionRef} className="section metodo-section">
      <div className="container">
        <div className="sobre-grid">
          <div className="sobre-media">
            <div className="about-card-glow"></div>
            <div className="about-card">
              <div className="about-header-card">
                <div className="about-avatar-profile">
                  <span className="logo-text-l">L</span><span className="logo-text-s">S</span>
                </div>
                <div>
                  <h3 className="about-name">Luidgi Souza</h3>
                  <p className="about-handle">Treinador & Especialista em Formação</p>
                </div>
              </div>
              <div className="custom-chat-showcase">
                <div className={cn("chat-bubble chat-student transition-all duration-500", chatStep >= 1 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4")}>
                  <p>&quot;Luidgi, você não tem noção! Subi 15kg no agachamento hoje, e o melhor: zero dores na lombar com a correção de postura que você me mandou no áudio!&quot;</p>
                  <span className="chat-time">Hoje às 11:32</span>
                </div>
                
                {chatStep === 2 && (
                  <div className="self-end bg-[#ccff00]/10 border border-[#ccff00]/30 rounded-2xl rounded-br-sm px-5 py-4 flex items-center h-[46px]">
                    <div className="typing-dots">
                      <span></span><span></span><span></span>
                    </div>
                  </div>
                )}
                
                <div className={cn("chat-bubble chat-coach transition-all duration-500", chatStep >= 3 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4")}>
                  <p>&quot;Fantástico! A rotação do seu quadril no vídeo de ontem estava perfeita. A carga distribuiu exatamente onde precisava. Bora pra próxima fase!&quot;</p>
                  <span className="chat-time">Hoje às 11:35</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="sobre-content">
            <span className="section-tag">O MÉTODO LS</span>
            <h2 className="section-title">EU VOU CORRIGIR A SUA EXECUÇÃO PELO WHATSAPP.</h2>
            <p className="sobre-text">
              Sem planilhas confusas de IA ou robôs de atendimento. Você vai gravar sua série, eu vou analisar a sua biomecânica e te enviar o ajuste exato em áudio. É assim que evitamos lesões e aceleramos o seu ganho de massa.
            </p>
            
            <div className="sobre-checkpoints">
              <div className="checkpoint-item">
                <span className="checkpoint-check">
                  <svg className="w-4 h-4 text-[#ccff00]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <circle cx="12" cy="12" r="6"></circle>
                    <circle cx="12" cy="12" r="2"></circle>
                  </svg>
                </span>
                <div>
                  <strong>Correção Biomecânica via Vídeo</strong> 
                  <p>Você filma, eu avalio. Ajusto sua postura e ângulos em tempo real pelo WhatsApp. O detalhe que faltava para o seu músculo finalmente responder.</p>
                </div>
              </div>
              <div className="checkpoint-item">
                <span className="checkpoint-check">
                  <svg className="w-4 h-4 text-[#ccff00]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="20" x2="18" y2="10"></line>
                    <line x1="12" y1="20" x2="12" y2="4"></line>
                    <line x1="6" y1="20" x2="6" y2="14"></line>
                  </svg>
                </span>
                <div>
                  <strong>Prescrição Clínica e Individual</strong>
                  <p>Zero achismo. O volume e a intensidade do seu treino serão calculados com base na sua capacidade de recuperação.</p>
                </div>
              </div>
              <div className="checkpoint-item">
                <span className="checkpoint-check">
                  <svg className="w-4 h-4 text-[#ccff00]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
                    <line x1="12" y1="18" x2="12.01" y2="18"></line>
                  </svg>
                </span>
                <div>
                  <strong>O Seu Shape na Palma da Mão</strong>
                  <p>Um App Premium com vídeos em alta definição de cada movimento, histórico de cargas e cronômetro. Foque no treino, o resto o sistema faz.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
