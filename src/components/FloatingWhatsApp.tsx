"use client";

import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const totalScrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      
      // Prevent division by zero
      if (totalScrollableHeight <= 0) return;

      const scrollPercentage = scrolled / totalScrollableHeight;
      // Show when user scrolls past 70% of the page
      setIsVisible(scrollPercentage >= 0.7);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const WHATSAPP_NUMBER = "5511999999999";
  const MESSAGE = "Olá Luidgi! Gostaria de saber mais sobre a Consultoria Online.";

  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(MESSAGE)}`}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "fixed bottom-6 right-6 z-[999] flex h-16 w-16 items-center justify-center rounded-full bg-[#ccff00] text-[#050505] shadow-[0_4px_20px_rgba(204,255,0,0.4)] transition-all duration-500 ease-in-out hover:scale-110",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
      )}
      aria-label="Fale comigo no WhatsApp"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-8 h-8"
      >
        <path
          fillRule="evenodd"
          d="M12 2C6.477 2 2 6.477 2 12c0 1.764.457 3.42 1.258 4.88L2 22l5.32-1.218C8.718 21.572 10.315 22 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm.006 17.592c-1.503 0-2.964-.383-4.275-1.11l-3.07.7.72-2.973A8.42 8.42 0 0 1 3.593 12c0-4.664 3.818-8.455 8.487-8.455C16.732 3.545 20.5 7.336 20.5 12s-3.768 8.455-8.487 8.455zm4.618-5.918c-.254-.127-1.5-.742-1.733-.827-.233-.085-.403-.127-.573.127-.17.254-.658.827-.806.996-.149.17-.297.19-.55.064-1.254-.627-2.316-1.484-3.134-2.522-.218-.276-.02-.423.106-.55.114-.114.254-.297.38-.445.128-.149.171-.255.255-.424.085-.17.042-.318-.022-.445-.064-.127-.573-1.378-.785-1.887-.206-.496-.416-.428-.572-.436-.149-.009-.319-.009-.489-.009s-.445.064-.678.318C8.784 7.973 8.083 8.63 8.083 9.967c0 1.336.933 2.63 1.06 2.8.127.17 1.91 2.915 4.625 4.082 1.636.702 2.378.847 3.204.757.817-.089 2.164-.784 2.47-1.59.306-.806.306-1.494.214-1.642-.092-.148-.348-.233-.602-.36z"
          clipRule="evenodd"
        />
      </svg>
    </a>
  );
}
