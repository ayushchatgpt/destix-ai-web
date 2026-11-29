"use client";

import React from "react";
import { motion } from "framer-motion";

export const FooterBrandMarquee: React.FC = () => {
  // Phrase string with asterisk separator, matching StarNext architecture
  const phrase = "DestiX AI*".split("");

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative my-8 sm:my-14 select-none overflow-hidden"
    >
      <motion.div
        className="flex w-max [will-change:transform]"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
      >
        {/* 4 Duplicates to ensure completely seamless infinite loop */}
        {[0, 1, 2, 3].map((copyIndex) => (
          <div key={copyIndex} className="flex shrink-0 items-center">
            {phrase.map((char, charIdx) => {
              const isAsterisk = char === "*";
              const spacingClass = isAsterisk ? "px-[3vw]" : "";
              const displayChar = isAsterisk ? "✦" : char === " " ? "\u00A0" : char;

              return (
                <motion.span
                  key={charIdx}
                  initial={{ y: "25%", opacity: 0 }}
                  whileInView={{ y: "0%", opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 1.1,
                    delay: 0.07 * charIdx,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`relative inline-block text-[11vw] sm:text-[9.5vw] md:text-[8vw] lg:text-[7.2vw] font-['Plus_Jakarta_Sans',sans-serif] font-bold leading-normal tracking-[-0.03em] select-none py-3`}
                >
                  {/* Layer 1: Base 3D Depth Shadow (Warm Obsidian & Champagne Extrusion) */}
                  <span
                    className={`absolute inset-0 select-none ${spacingClass}`}
                    style={{
                      color: "#0E0D0B",
                      textShadow: `
                        0.003em 0.004em 0 rgba(184, 135, 70, 0.50),
                        0.006em 0.008em 0 rgba(140, 100, 50, 0.45),
                        0.009em 0.012em 0 rgba(90, 60, 30, 0.40),
                        0.012em 0.016em 0 rgba(50, 30, 15, 0.35),
                        0.022em 0.036em 0.040em rgba(0, 0, 0, 0.55)
                      `,
                    }}
                    aria-hidden="true"
                  >
                    {displayChar}
                  </span>

                  {/* Layer 2: Frosted Glass Body with Specular Bevel Rim Stroke */}
                  <span
                    className={`relative block bg-clip-text text-transparent select-none [-webkit-text-stroke:1px_rgba(255,255,255,0.30)] [filter:drop-shadow(0_-1px_0_rgba(255,255,255,0.35))_drop-shadow(0_0_14px_rgba(184,135,70,0.25))] ${spacingClass}`}
                    style={{
                      backgroundImage: isAsterisk
                        ? "linear-gradient(160deg, #F6EFE2 0%, #D4A373 50%, #B88746 100%)"
                        : "linear-gradient(160deg, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0.10) 30%, rgba(212, 163, 115, 0.08) 55%, rgba(255, 255, 255, 0.08) 80%, rgba(255, 255, 255, 0.20) 100%)",
                    }}
                  >
                    {displayChar}
                  </span>

                  {/* Layer 3: StarNext Liquid Specular Flash Shimmer Beam (Staggered by letter) */}
                  <motion.span
                    className={`absolute inset-0 bg-clip-text text-transparent select-none pointer-events-none ${spacingClass}`}
                    style={{
                      backgroundImage:
                        "linear-gradient(115deg, transparent 38%, rgba(255, 255, 255, 0.12) 44%, rgba(255, 245, 220, 0.70) 49%, rgba(212, 163, 115, 0.30) 53%, transparent 60%)",
                      backgroundSize: "300% 100%",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                    animate={{ backgroundPosition: ["150% 0%", "-50% 0%"] }}
                    transition={{
                      duration: 2.8,
                      repeat: Infinity,
                      repeatDelay: 3,
                      ease: "easeInOut",
                      delay: 0.12 * charIdx,
                    }}
                    aria-hidden="true"
                  >
                    {displayChar}
                  </motion.span>
                </motion.span>
              );
            })}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default FooterBrandMarquee;
