"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Dumbbell, Zap, Flame, Sprout, BicepsFlexed, Activity, Skull, Building2, Home } from "lucide-react";

export function SimulatorSection() {
  const [goal, setGoal] = useState("masculino_hipertrofia");
  const [experience, setExperience] = useState("iniciante");
  const [location, setLocation] = useState("academia");
  const [showOutput, setShowOutput] = useState(false);

  const [outputData, setOutputData] = useState({
    title: "",
    desc: "",
    division: "",
    frequency: "",
    focus: "",
    planBadge: "",
    planName: "",
    planPrice: "",
    whatsappLink: ""
  });

  const WHATSAPP_NUMBER = "5511999999999"; // Can be changed to real number

  const runSimulation = () => {
    let title = "";
    let desc = "";
    let division = "";
    let frequency = "";
    let focus = "";
    let planBadge = "RECOMENDADO";
    let planName = "Plano Trimestral";
    let planPrice = "R$ 99/mês";
    
    let goalText = "";
    let expText = "";
    let locText = "";

    if (location === "casa") {
      locText = "Em Casa / Parque";
      division = "Fullbody Core";
      frequency = "3x a 4x por semana";
      focus = "Tensão sob Tempo Estendido";
      planName = "Plano Trimestral";
      planPrice = "R$ 99/mês";
      
      if (goal === "masculino_hipertrofia") {
        goalText = "Hipertrofia Corporal";
        title = "Protocolo Calistenia Masculino & Hipertrofia";
        desc = "Como você irá treinar em casa, o treino focará em exercícios multiarticulares de alta demanda (como flexões inclinadas, barras fixas se tiver acesso, e agachamento búlgaro). Utilizaremos técnicas de cadência controlada e holds isométricos para maximizar a quebra de fibras sem pesos externos.";
      } else if (goal === "feminino_definicao") {
        goalText = "Tonificação Inferior";
        title = "Protocolo Home-Workout Glúteos & Definição";
        desc = "Treinamento em casa com foco extremo em membros inferiores e core. Utilizaremos divisões de estímulos que recrutam glúteos e quadríceps através de exercícios unilaterais intensos (como agachamento sumô com pausa, elevação pélvica unilateral com contração de pico e pranchas dinâmicas).";
      } else {
        goalText = "Emagrecimento Estético";
        title = "Protocolo Home-Burn Emagrecimento Estético";
        desc = "Circuito metabólico inteligente utilizando calistenia de alta densidade. O treino será estruturado em blocos de esforço alternando membros superiores, inferiores e estímulos cardiovasculares contínuos para manter sua taxa metabólica elevada por até 36 horas pós-treino.";
      }
    } else {
      locText = "Na Academia";
      if (goal === "masculino_hipertrofia") {
        goalText = "Hipertrofia & Massa";
        if (experience === "iniciante") {
          expText = "Iniciante";
          title = "Adaptação Anatômica & Aprendizado Motor";
          desc = "Iniciaremos com um bloco de adaptação neuromuscular e aprendizado motor dos grandes levantamentos (supino, agachamento livre e puxadas). O volume é moderado para condicionar tendões e articulações, prevenindo lesões precoces no início da sua jornada.";
          division = "AB Superior / Inferior";
          frequency = "4x por semana";
          focus = "Foco Técnico & Tendíneo";
          planName = "Plano Trimestral";
          planPrice = "R$ 99/mês";
        } else if (experience === "intermediario") {
          expText = "Intermediário";
          title = "Progressão de Sobrecarga e Volume Controlado";
          desc = "Você já treina mas está estagnado. Aplicaremos uma periodização com foco em sobrecarga progressiva linear e ganho de força mecânica. Divisão otimizada para dar descanso de 48h a 72h por grupo muscular, estimulando síntese proteica máxima.";
          division = "Push / Pull / Legs (PPL)";
          frequency = "5x por semana";
          focus = "Sobrecarga Sistemática";
          planName = "Plano Trimestral";
          planPrice = "R$ 99/mês";
        } else {
          expText = "Avançado";
          title = "Periodização Ondulatória & Quebra de Platôs";
          desc = "Para o seu nível avançado, entraremos com um macrociclo alternando força máxima e choque metabólico. Focaremos na biomecânica das alavancas para corrigir assimetrias de peitoral e ombros. Métodos avançados como rest-pause e clusters serão implementados.";
          division = "PHAT / ABCD Dividido";
          frequency = "5x a 6x por semana";
          focus = "Densidade Limiar & Força";
          planName = "Plano Semestral";
          planPrice = "R$ 85/mês";
          planBadge = "MELHOR ESCOLHA";
        }
      } else if (goal === "feminino_definicao") {
        goalText = "Pernas & Glúteos";
        if (experience === "iniciante") {
          expText = "Iniciante";
          title = "Feminino Tonificação: Ativação Neuromuscular";
          desc = "O foco é restabelecer a ativação correta do glúteo máximo e médio, corrigindo o encurtamento comum de quadril. Exercícios com vetor horizontal e vertical organizados para fortalecer a coxa e joelhos, criando uma base sólida livre de lesões.";
          division = "AB Superior / Inferior";
          frequency = "4x por semana";
          focus = "Mecânica e Ativação";
        } else if (experience === "intermediario") {
          expText = "Intermediário";
          title = "Recomposição Corporal & Densidade Inferior";
          desc = "Divisão estratégica focada em alta densidade para membros inferiores (2x a 3x por semana), garantindo recuperação completa para as coxas e glúteos. Técnicas de pico de contração e drop-sets em isoladores para desenhar o músculo rapidamente.";
          division = "Lower / Upper / Lower";
          frequency = "5x por semana";
          focus = "Hipertrofia de Glúteos";
        } else {
          expText = "Avançado";
          title = "Feminino Elite: Micro-Periodização Estética";
          desc = "Protocolo de alta intensidade focado em esculpir o corpo. Utilizaremos periodização ondulatória diária, métodos de exaustão concêntrica extrema e ativação pré-estiramento nos glúteos. Perfeito para eliminar gorduras localizadas com massa densa.";
          division = "ABCD (Foco Inferiores)";
          frequency = "5x a 6x por semana";
          focus = "Periodização Ondulatória";
          planName = "Plano Semestral";
          planPrice = "R$ 85/mês";
          planBadge = "MELHOR ESCOLHA";
        }
      } else {
        goalText = "Emagrecimento Estético";
        expText = experience === "iniciante" ? "Iniciante" : experience === "intermediario" ? "Intermediário" : "Avançado";
        title = "Protocolo Metabólico Strength & Burn";
        desc = "Estratégia voltada para emagrecimento sem flacidez. Estruturamos treinos de força intensos (para sinalizar ao cérebro que preserve a massa muscular) associados a circuitos funcionais de alta taxa de esforço e treinos aeróbicos calculados individualmente.";
        division = "Fullbody / Superior-Inferior";
        frequency = "4x a 5x por semana";
        focus = "Déficit Calórico & Tônus";
      }
    }

    const formattedExp = expText ? ` como *${expText}*` : "";
    const simMessage = `Olá Luidgi! Acabei de rodar o Simulador de Treino na sua página.\n\n📊 *MEUS DADOS DE TREINO:*\n🎯 Objetivo: *${goalText}*\n🧠 Experiência: *${expText || "Foco Geral"}*\n🏢 Local: *${locText}*\n⚡ Divisão Sugerida: *${division}*\n\n📦 Gostaria de dar início à consultoria e fechar o *${planName}*. Como começamos?`;
    
    setOutputData({
      title, desc, division, frequency, focus, planBadge, planName, planPrice, whatsappLink: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(simMessage)}`
    });

    setShowOutput(true);
    setTimeout(() => {
      document.getElementById("sim-output-card")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 100);
  };

  return (
    <section id="simulador" className="section simulador-section">
      <div className="planos-bg-pattern"></div>
      <div className="container">
        <div className="text-center">
          <span className="section-tag">O SEU PONTO DE PARTIDA</span>
          <h2 className="section-title">ME DIGA QUAL É O SEU CENÁRIO ATUAL.</h2>
          <p className="section-subtitle">
            Preciso entender exatamente de onde estamos partindo. Selecione as 3 opções abaixo para eu estruturar a base do seu planejamento biomecânico.
          </p>
        </div>
        
        <div className="simulator-box">
          <div className="sim-steps-wrapper">
            {/* Step 1 */}
            <div className="sim-step" data-step="1">
              <h4 className="sim-step-title">1. QUAL É O SEU FOCO PRINCIPAL HOJE?</h4>
              <div className="sim-options-grid">
                <button className={cn("sim-opt-btn", goal === "masculino_hipertrofia" && "active")} onClick={() => setGoal("masculino_hipertrofia")}>
                  <span className="opt-emoji" style={{ display: "flex", justifyContent: "center", marginBottom: "8px", color: goal === "masculino_hipertrofia" ? "#ccff00" : "#a1a1aa" }}>
                    <Dumbbell className="w-7 h-7 sm:w-8 sm:h-8" strokeWidth={1.5} />
                  </span>
                  <span className="opt-text">Construção e Volume (Foco em ganho máximo de massa)</span>
                </button>
                <button className={cn("sim-opt-btn", goal === "feminino_definicao" && "active")} onClick={() => setGoal("feminino_definicao")}>
                  <span className="opt-emoji" style={{ display: "flex", justifyContent: "center", marginBottom: "8px", color: goal === "feminino_definicao" ? "#ccff00" : "#a1a1aa" }}>
                    <Zap className="w-7 h-7 sm:w-8 sm:h-8" strokeWidth={1.5} />
                  </span>
                  <span className="opt-text">Pernas e Glúteos (Foco em membros inferiores)</span>
                </button>
                <button className={cn("sim-opt-btn", goal === "ambos_emagrecimento" && "active")} onClick={() => setGoal("ambos_emagrecimento")}>
                  <span className="opt-emoji" style={{ display: "flex", justifyContent: "center", marginBottom: "8px", color: goal === "ambos_emagrecimento" ? "#ccff00" : "#a1a1aa" }}>
                    <Flame className="w-7 h-7 sm:w-8 sm:h-8" strokeWidth={1.5} />
                  </span>
                  <span className="opt-text">Definição (Secar gordura preservando a massa)</span>
                </button>
              </div>
            </div>

            {/* Step 2 */}
            <div className="sim-step" data-step="2">
              <h4 className="sim-step-title">2. QUAL O SEU NÍVEL DE EXPERIÊNCIA?</h4>
              <div className="sim-options-grid">
                <button className={cn("sim-opt-btn", experience === "iniciante" && "active")} onClick={() => setExperience("iniciante")}>
                  <span className="opt-emoji" style={{ display: "flex", justifyContent: "center", marginBottom: "8px", color: experience === "iniciante" ? "#ccff00" : "#a1a1aa" }}>
                    <Sprout className="w-7 h-7 sm:w-8 sm:h-8" strokeWidth={1.5} />
                  </span>
                  <span className="opt-text">Iniciante (Começando ou voltando do zero)</span>
                </button>
                <button className={cn("sim-opt-btn", experience === "intermediario" && "active")} onClick={() => setExperience("intermediario")}>
                  <span className="opt-emoji" style={{ display: "flex", justifyContent: "center", marginBottom: "8px", color: experience === "intermediario" ? "#ccff00" : "#a1a1aa" }}>
                    <Activity className="w-7 h-7 sm:w-8 sm:h-8" strokeWidth={1.5} />
                  </span>
                  <span className="opt-text">Intermediário (Treino, mas os resultados estagnaram)</span>
                </button>
                <button className={cn("sim-opt-btn", experience === "avancado" && "active")} onClick={() => setExperience("avancado")}>
                  <span className="opt-emoji" style={{ display: "flex", justifyContent: "center", marginBottom: "8px", color: experience === "avancado" ? "#ccff00" : "#a1a1aa" }}>
                    <Skull className="w-7 h-7 sm:w-8 sm:h-8" strokeWidth={1.5} />
                  </span>
                  <span className="opt-text">Avançado (Preciso quebrar platôs de força)</span>
                </button>
              </div>
            </div>

            {/* Step 3 */}
            <div className="sim-step" data-step="3">
              <h4 className="sim-step-title">3. ONDE VOCÊ VAI TREINAR?</h4>
              <div className="sim-options-grid">
                <button className={cn("sim-opt-btn", location === "academia" && "active")} onClick={() => setLocation("academia")}>
                  <span className="opt-emoji" style={{ display: "flex", justifyContent: "center", marginBottom: "8px", color: location === "academia" ? "#ccff00" : "#a1a1aa" }}>
                    <Building2 className="w-7 h-7 sm:w-8 sm:h-8" strokeWidth={1.5} />
                  </span>
                  <span className="opt-text">Na Academia (Estrutura completa)</span>
                </button>
                <button className={cn("sim-opt-btn", location === "casa" && "active")} onClick={() => setLocation("casa")}>
                  <span className="opt-emoji" style={{ display: "flex", justifyContent: "center", marginBottom: "8px", color: location === "casa" ? "#ccff00" : "#a1a1aa" }}>
                    <Home className="w-7 h-7 sm:w-8 sm:h-8" strokeWidth={1.5} />
                  </span>
                  <span className="opt-text">Em Casa (Adaptação com o que tem)</span>
                </button>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-30">
            <button className="btn btn-primary btn-simulator-generate" onClick={runSimulation}>
              AVANÇAR PARA O MEU PLANO ➔
            </button>
          </div>

          {/* Simulator Output Display Screen */}
          {showOutput && (
            <div id="sim-output-card" className="sim-output-display mt-8">
              <div className="sim-output-header">
                <div className="pulse-dot"></div>
                <span className="output-header-tag">ESTRUTURA DE RESULTADOS GERADA</span>
              </div>
              <div className="sim-output-grid">
                <div className="output-col-main">
                  <h3 className="output-main-title">{outputData.title}</h3>
                  <p className="output-main-desc">{outputData.desc}</p>
                  
                  <div className="output-stats-badges">
                    <div className="out-badge">
                      <span className="out-badge-lbl">Divisão Recomendada</span>
                      <strong>{outputData.division}</strong>
                    </div>
                    <div className="out-badge">
                      <span className="out-badge-lbl">Frequência Ideal</span>
                      <strong>{outputData.frequency}</strong>
                    </div>
                    <div className="out-badge">
                      <span className="out-badge-lbl">Estratégia Principal</span>
                      <strong>{outputData.focus}</strong>
                    </div>
                  </div>
                </div>
                <div className="output-col-sidebar">
                  <h4 className="sidebar-title">Ação Imediata Recomendada</h4>
                  <p className="sidebar-text">Para viabilizar essa estrutura com segurança e garantir minha supervisão no seu WhatsApp, este é o caminho:</p>
                  <div className="sidebar-plan-highlight">
                    <span 
                      className="badge-recom" 
                      style={outputData.planBadge === "MELHOR ESCOLHA" ? { backgroundColor: "#fff", color: "#000" } : {}}
                    >
                      {outputData.planBadge}
                    </span>
                    <h5 className="recommended-plan-name">{outputData.planName}</h5>
                    <p className="recommended-plan-price">{outputData.planPrice}</p>
                  </div>
                  <a href={outputData.whatsappLink} target="_blank" rel="noreferrer" className="btn btn-primary btn-sim-whatsapp w-100 mt-4">
                    VALIDAR MEU TREINO AGORA NO WHATSAPP
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
