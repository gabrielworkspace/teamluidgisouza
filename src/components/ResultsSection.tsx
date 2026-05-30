import React from "react";
import { Heart, MessageCircle, Send, MoreHorizontal } from "lucide-react";

export function ResultsSection() {
  const images = [
    "/Screenshot 2026-05-27 at 16-58-24 Instagram.png",
    "/Screenshot 2026-05-27 at 16-58-27 Instagram.png",
    "/Screenshot 2026-05-27 at 16-58-32 Instagram.png",
    "/Screenshot 2026-05-27 at 16-58-35 Instagram.png",
    "/Screenshot 2026-05-27 at 16-58-39 Instagram.png"
  ];

  return (
    <section id="resultados" className="section resultados-section">
      <div className="container">
        <div className="text-center">
          <span className="section-tag">O ESPELHO NÃO MENTE</span>
          <h2 className="section-title">A BIOMECÂNICA NA PRÁTICA: O FIM DA ESTAGNAÇÃO.</h2>
          <p className="section-subtitle">
            Eles também culpavam a genética e os treinos antigos. Até aplicarmos os ajustes exatos que o corpo deles precisava. Resultados reais de quem parou de suar à toa e começou a treinar com inteligência.
          </p>
        </div>
        
        <div className="instagram-grid">
          {images.map((src, idx) => (
            <div key={idx} className="insta-card">
              <div className="insta-header">
                <div className="insta-profile-avatar">
                  <span className="logo-text-l">L</span><span className="logo-text-s">S</span>
                </div>
                <div>
                  <span className="insta-username">team.luidgetsouza</span>
                  <span className="insta-location">Team LS em Ação</span>
                </div>
                <MoreHorizontal className="insta-dots ml-auto" />
              </div>
              <div className="insta-image-box">
                <img src={src} alt="Evolução Aluno Team LS" className="insta-img" />
              </div>
              <div className="insta-footer">
                <div className="insta-actions">
                  <Heart className="w-5 h-5" />
                  <MessageCircle className="w-5 h-5" />
                  <Send className="w-5 h-5" />
                </div>
                <p className="insta-likes">Consistência que gera admiração.</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
