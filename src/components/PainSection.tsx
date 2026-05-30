"use client";

import React from "react";
import { XSquare } from "lucide-react";
import { motion } from "framer-motion";

export function PainSection() {
  const problems = [
    {
      title: "A ILUSÃO DA FICHA DE GAVETA",
      desc: "Você recebe o mesmo treino de 50 outras pessoas. Seu corpo precisa de ângulos e estímulos específicos. O \"copia e cola\" das academias só gera cansaço, não hipertrofia."
    },
    {
      title: "A FALHA CEGA E O SUOR",
      desc: "Levantar peso sem periodização frita seu sistema nervoso. Suor não é métrica de progresso. Técnica impecável e sobrecarga inteligente são."
    },
    {
      title: "A EXECUÇÃO NO ESCURO",
      desc: "Aquela fisgada no ombro não é normal. É o preço de treinar sem supervisão técnica. Uma repetição errada hoje é a lesão que te tira dos treinos amanhã."
    }
  ];

  return (
    <section id="problema" className="section problema-section">
      <div className="container text-center">
        <span className="section-tag">O FIM DO PLATÔ</span>
        <h2 className="section-title">O SISTEMA FOI DESENHADO PARA VOCÊ ESTAGNAR.</h2>
        <p className="section-subtitle">
          Você não tem resultados porque está usando um método feito para a massa, não para a sua biomecânica. Veja os 3 erros que estão sabotando o seu shape hoje:
        </p>
        
        <div className="problemas-grid">
          {problems.map((prob, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              whileHover={{ y: -5 }}
              className="problema-card relative group overflow-hidden border border-transparent hover:border-[#ff3838]/30 hover:shadow-[0_10px_30px_rgba(255,56,56,0.1)] transition-colors transition-shadow duration-500"
            >
              {/* Subtle hover gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#ff3838]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div className="problema-icon-bg relative z-10 transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(255,56,56,0.4)] group-hover:border-[#ff3838]/50">
                <XSquare className="w-[26px] h-[26px] text-[#ff3838] transition-colors duration-300 group-hover:drop-shadow-[0_0_8px_rgba(255,56,56,0.8)]" strokeWidth={2.5} />
              </div>
              
              <h3 className="problema-card-title relative z-10 transition-colors duration-300 group-hover:text-white">
                {prob.title}
              </h3>
              
              <p className="problema-card-desc relative z-10 transition-colors duration-300 group-hover:text-gray-300">
                {prob.desc}
              </p>
              
              {/* Bottom red glowing line on hover */}
              <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-[#ff3838] to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-out origin-center opacity-80" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
