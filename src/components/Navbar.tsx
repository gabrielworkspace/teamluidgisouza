"use client";

import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section[id]");
      const currentScrollY = window.pageYOffset;

      sections.forEach(sec => {
        const htmlElement = sec as HTMLElement;
        const height = htmlElement.offsetHeight;
        const top = htmlElement.offsetTop - 120;
        const id = htmlElement.getAttribute("id");

        if (currentScrollY > top && currentScrollY <= top + height) {
          if (id) setActiveHash(`#${id}`);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
    document.body.style.overflow = !isDrawerOpen ? "hidden" : "auto";
  };

  const closeDrawer = () => {
    setIsDrawerOpen(false);
    document.body.style.overflow = "auto";
  };

  const navLinks = [
    { href: "#problema", label: "O Problema" },
    { href: "#metodo", label: "A Solução" },
    { href: "#simulador", label: "Seu Treino" },
    { href: "#planos", label: "Aplicação" },
    { href: "#resultados", label: "Provas" },
    { href: "#faq", label: "FAQ" },
  ];

  return (
    <>
      <header className="navbar">
        <div className="container navbar-container">
          <a href="#" className="logo-area" onClick={(e) => { e.preventDefault(); window.scrollTo(0, 0); }}>
            <div className="logo-icon">
              <span className="logo-text-l">L</span><span className="logo-text-s">S</span>
            </div>
            <div className="logo-brand">
              <span className="brand-top">TEAM</span>
              <span className="brand-bottom">LUIDGI SOUZA</span>
            </div>
          </a>
          
          <nav className="nav-menu">
            {navLinks.map((link) => (
              <a 
                key={link.href} 
                href={link.href} 
                className={cn("nav-link", activeHash === link.href && "active")}
              >
                {link.label}
              </a>
            ))}
          </nav>
          
          <div className="nav-actions">
            <a href="#simulador" className="btn btn-nav">COMEÇAR AGORA</a>
          </div>
          
          <button className="mobile-menu-toggle" aria-label="Abrir Menu" onClick={toggleDrawer}>
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      <div className={cn("mobile-drawer", isDrawerOpen && "open")}>
        <div className="drawer-header">
          <div className="logo-icon">
            <span className="logo-text-l">L</span><span className="logo-text-s">S</span>
          </div>
          <button className="drawer-close" aria-label="Fechar Menu" onClick={closeDrawer}>
            <X className="w-6 h-6" />
          </button>
        </div>
        <nav className="drawer-nav">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="drawer-link" onClick={closeDrawer}>
              {link.label}
            </a>
          ))}
          <a href="#simulador" className="btn btn-primary btn-drawer-cta" onClick={closeDrawer}>
            COMEÇAR AGORA ⚡
          </a>
        </nav>
      </div>
    </>
  );
}
