"use client";

import React from "react";
import { PulseFitHero } from "@/components/ui/pulse-fit-hero";
import { Trophy, Dna, Medal } from "lucide-react";

export default function PulseFitHeroDemo() {
  return (
    <PulseFitHero
      logo="Team Luidgi Souza"
      navigation={[
        { label: "O Problema", onClick: () => console.log("O Problema") },
        { label: "O Método", onClick: () => console.log("O Método") },
        { label: "Seu Treino", onClick: () => console.log("Seu Treino") },
        { label: "Planos", onClick: () => console.log("Planos") },
        { label: "Resultados", onClick: () => console.log("Resultados") },
      ]}
      ctaButton={{
        label: "Começar Agora",
        onClick: () => console.log("Começar Agora"),
      }}
      superHeadline="O FIM DAS FICHAS DE GAVETA"
      title="PARE DE CULPAR A SUA GENÉTICA."
      subtitle="O seu esforço não é o problema, o treino genérico sim. Receba um planejamento biomecânico exato e meu acompanhamento no WhatsApp para destravar seu shape."
      primaryAction={{
        label: "QUERO MUDAR MEU SHAPE AGORA",
        onClick: () => console.log("Start training"),
      }}
      secondaryAction={{
        label: "Como funciona a mentoria",
        onClick: () => console.log("Browse programs"),
      }}
      badges={[
        <span key="1" className="flex items-center gap-2"><Trophy className="w-4 h-4 text-[#ccff00]" /> Campeão Men's Physique</span>,
        <span key="2" className="flex items-center gap-2"><Dna className="w-4 h-4 text-[#ccff00]" /> Biomecânica Aplicada</span>,
        <span key="3" className="flex items-center gap-2"><Medal className="w-4 h-4 text-[#ccff00]" /> Atleta Classic Physique</span>
      ]}
      socialProof={{
        avatars: [
          "/L.png",
          "/Screenshot 2026-05-27 at 16-58-24 Instagram.png",
          "/Screenshot 2026-05-27 at 16-58-27 Instagram.png"
        ]
      }}
      programs={[
        {
          image: "/L.png",
          category: "ACOMPANHAMENTO",
          title: "Correção Postural Cirúrgica",
          onClick: () => console.log("Correção"),
        },
        {
          image: "/l2.png",
          category: "RESULTADOS",
          title: "Prescrição Baseada em Evidências",
          onClick: () => console.log("Evidências"),
        },
        {
          image: "/l3.png",
          category: "SUPORTE VIP",
          title: "Controle Absoluto na Palma da Mão",
          onClick: () => console.log("Suporte"),
        }
      ]}
    />
  );
}
