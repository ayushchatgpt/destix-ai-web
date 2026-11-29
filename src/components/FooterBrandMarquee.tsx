"use client";

import React from "react";

const BrandWordBlock: React.FC = () => {
  return (
    <div className="inline-flex items-center shrink-0 mx-6 sm:mx-10 md:mx-14 select-none">
      {/* "DestiX AI" 3D Glassmorphic Word */}
      <span className="relative inline-block text-[18vw] sm:text-[14vw] md:text-[11vw] font-['Plus_Jakarta_Sans',sans-serif] font-black tracking-[-0.035em] leading-none select-none uppercase">
        {/* Layer 1: 3D Depth & Extruded Bevel */}
        <span
          className="absolute inset-0 select-none"
          style={{
            color: "#0c0b09",
            textShadow: `
              0.002em 0.003em 0 rgba(255, 255, 255, 0.15),
              0.004em 0.006em 0 rgba(0, 0, 0, 0.50),
              0.008em 0.012em 0 rgba(0, 0, 0, 0.65),
              0.012em 0.018em 0 rgba(0, 0, 0, 0.80),
              0.020em 0.035em 0.045em rgba(0, 0, 0, 0.90)
            `,
          }}
          aria-hidden="true"
        >
          DestiX AI
        </span>

        {/* Layer 2: Translucent Frosted Glass & Crisp Specular Rim */}
        <span
          className="relative block bg-clip-text text-transparent select-none"
          style={{
            WebkitTextStroke: "1.5px rgba(255, 255, 255, 0.32)",
            filter:
              "drop-shadow(0 -1px 0 rgba(255, 255, 255, 0.45)) drop-shadow(0 0 24px rgba(255, 255, 255, 0.08))",
            backgroundImage: `linear-gradient(175deg,
              rgba(255, 255, 255, 0.32) 0%,
              rgba(255, 255, 255, 0.10) 35%,
              rgba(255, 255, 255, 0.03) 60%,
              rgba(255, 255, 255, 0.08) 85%,
              rgba(255, 255, 255, 0.20) 100%
            )`,
          }}
        >
          DestiX AI
        </span>

        {/* Layer 3: Animated Specular Gleam Sweep */}
        <span
          className="absolute inset-0 bg-clip-text text-transparent animate-text-shimmer select-none pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(115deg,
              transparent 35%,
              rgba(255, 255, 255, 0.12) 44%,
              rgba(255, 255, 255, 0.80) 50%,
              rgba(255, 255, 255, 0.16) 56%,
              transparent 65%
            )`,
            backgroundSize: "250% 100%",
          }}
          aria-hidden="true"
        >
          DestiX AI
        </span>
      </span>

      {/* Elegant Separator Star */}
      <span
        className="ml-8 sm:ml-12 md:ml-16 text-[8vw] sm:text-[6vw] md:text-[5vw] text-[#B88746] select-none leading-none opacity-85"
        style={{
          filter: "drop-shadow(0 0 18px rgba(184, 135, 70, 0.5))",
        }}
        aria-hidden="true"
      >
        ✦
      </span>
    </div>
  );
};

export const FooterBrandMarquee: React.FC = () => {
  return (
    <div className="relative z-0 w-full overflow-hidden text-white pt-10 pb-6 pointer-events-none select-none">
      <div className="flex w-max animate-marquee will-change-transform pointer-events-none">
        {/* Set of 4 repeating blocks to ensure a completely seamless continuous infinite loop without gaps */}
        {[0, 1, 2, 3].map((setIndex) => (
          <div key={setIndex} className="flex shrink-0 items-center">
            <BrandWordBlock />
          </div>
        ))}
      </div>
    </div>
  );
};

export default FooterBrandMarquee;
