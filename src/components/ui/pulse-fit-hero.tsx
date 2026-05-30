"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ChevronDown, ArrowRight, User } from "lucide-react";

interface NavigationItem {
  label: string;
  hasDropdown?: boolean;
  onClick?: () => void;
}

interface ProgramCard {
  image: string;
  category: string;
  title: string;
  onClick?: () => void;
}

interface PulseFitHeroProps {
  logo?: string;
  navigation?: NavigationItem[];
  ctaButton?: {
    label: string;
    onClick: () => void;
  };
  superHeadline?: string;
  title: string;
  subtitle: string;
  primaryAction?: {
    label: string;
    onClick: () => void;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  badges?: React.ReactNode[];
  socialProof?: {
    avatars: string[];
  };
  programs?: ProgramCard[];
  className?: string;
  children?: React.ReactNode;
}

export function PulseFitHero({
  logo = "PulseFit",
  navigation = [],
  ctaButton,
  superHeadline,
  title,
  subtitle,
  primaryAction,
  secondaryAction,
  badges,
  socialProof,
  programs = [],
  className,
  children,
}: PulseFitHeroProps) {
  return (
    <section
      className={cn(
        "relative w-full flex flex-col overflow-hidden overflow-x-hidden bg-black text-white",
        className
      )}
      role="banner"
      aria-label="Hero section"
    >
      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#111] via-black to-black -z-10" />

      {/* Main Content */}
      {children ? (
        <div className="relative z-10 w-full min-h-[92vh] flex flex-col justify-center">
          {children}
        </div>
      ) : (
        <div className="relative z-10 flex flex-col items-center justify-center w-full min-h-[92vh] px-4 pt-20 pb-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col items-center text-center max-w-4xl gap-8"
          >
            {/* Super Headline */}
            {superHeadline && (
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-inter font-bold text-[#ccff00] text-sm sm:text-base tracking-widest uppercase mb-[-16px]"
              >
                {superHeadline}
              </motion.span>
            )}

            {/* Title */}
            <h1 className="font-inter font-bold text-[clamp(36px,6vw,72px)] leading-[1.1] text-white tracking-tight uppercase">
              {title}
            </h1>

            {/* Subtitle */}
            <p className="font-inter font-normal text-[clamp(16px,2vw,20px)] leading-[1.6] text-gray-400 max-w-[700px]">
              {subtitle}
            </p>

            {/* Action Buttons */}
            {(primaryAction || secondaryAction) && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row items-center gap-4 mt-6 w-full sm:w-auto"
              >
                {primaryAction && (
                  <button
                    onClick={primaryAction?.onClick}
                    className="btn btn-primary !rounded-full text-[1.1rem] !px-10 !py-4 touch-manipulation"
                  >
                    {primaryAction.label}
                    <ArrowRight className="w-5 h-5 ml-2" strokeWidth={3} />
                  </button>
                )}

                {secondaryAction && (
                  <button
                    onClick={secondaryAction?.onClick}
                    className="btn btn-secondary !rounded-full text-[1.1rem] !px-10 !py-4 hover:border-[#ccff00] hover:text-[#ccff00] touch-manipulation"
                  >
                    {secondaryAction.label}
                  </button>
                )}
              </motion.div>
            )}

            {/* Badges of Authority */}
            {badges && badges.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="flex flex-wrap items-center justify-center gap-4 mt-4"
              >
                {badges.map((badge, idx) => (
                  <div key={idx} className="bg-[#121214] border border-white/10 rounded-full px-8 py-3.5 font-inter font-medium text-[14px] text-white">
                    {badge}
                  </div>
                ))}
              </motion.div>
            )}

            {/* Social Proof */}
            {socialProof && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6 w-full"
              >
                <div className="flex flex-row -space-x-3">
                  {socialProof.avatars.map((_, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center rounded-full border-[2px] border-[#050505] w-12 h-12 bg-[#1a1a24]"
                    >
                      <User className="w-6 h-6 text-gray-400" />
                    </div>
                  ))}
                </div>
                <div className="flex flex-col justify-center items-center sm:items-start text-center sm:text-left gap-1">
                  <div className="flex items-center gap-1 text-[#D4FF00] text-[15px] leading-none">
                    <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                    <span className="font-inter font-bold text-white ml-2 text-[14px]">Mais de 35 alunos</span>
                  </div>
                  <span className="font-inter font-normal text-[#9CA3AF] text-[14px] max-w-[320px] leading-snug">
                    Destravando shapes com a prática dos palcos e a ciência do movimento.
                  </span>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}

      {/* Program Cards Carousel */}
      {programs.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="relative z-10 w-full overflow-hidden py-[60px]"
        >
          {/* Gradient Overlays */}
          <div className="absolute left-0 top-0 bottom-0 z-10 pointer-events-none w-[150px] bg-gradient-to-r from-black to-transparent" />
          <div className="absolute right-0 top-0 bottom-0 z-10 pointer-events-none w-[150px] bg-gradient-to-l from-black to-transparent" />

          {/* Scrolling Container */}
          <motion.div
            className="flex items-center gap-6 pl-6 w-max"
            animate={{
              x: [0, -(programs.length * 380)],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: programs.length * 3,
                ease: "linear",
              },
            }}
          >
            {/* Duplicate programs for seamless loop */}
            {[...programs, ...programs, ...programs, ...programs].map((program, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -10 }}
                transition={{ duration: 0.3 }}
                onClick={program?.onClick}
                className="flex-shrink-0 cursor-pointer relative overflow-hidden w-[280px] h-[380px] sm:w-[356px] sm:h-[480px] rounded-3xl shadow-xl touch-manipulation"
              >
                {/* Image */}
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
