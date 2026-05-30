import { Navbar } from "@/components/Navbar";
import PulseFitHeroDemo from "@/components/demo";
import { PainSection } from "@/components/PainSection";
import { MethodSection } from "@/components/MethodSection";
import { SimulatorSection } from "@/components/SimulatorSection";
import { PricingSection } from "@/components/PricingSection";
import { ResultsSection } from "@/components/ResultsSection";
import { FAQSection } from "@/components/FAQSection";
import { CinematicFooter } from "@/components/ui/motion-footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <div className="relative w-full bg-black min-h-screen font-sans selection:bg-[#ccff00]/20 overflow-x-hidden">
      <Navbar />
      {/* 
        MAIN CONTENT AREA 
        We use a high z-index and background to allow the user 
        to scroll down and reveal the fixed footer securely underneath.
      */}
      <main className="relative z-10 w-full min-h-screen bg-black flex flex-col shadow-[0_20px_50px_rgba(0,0,0,1)] pb-10">
        <PulseFitHeroDemo />
        <PainSection />
        <MethodSection />
        <SimulatorSection />
        <PricingSection />
        <ResultsSection />
        <FAQSection />
      </main>
      <FloatingWhatsApp />
    </div>
  );
}
