"use client";

import React from "react";

const BrandWordBlock: React.FC = () => {
  return (
    <div className="inline-flex items-center shrink-0 mx-6 sm:mx-10 md:mx-14 select-none">
      {/* "DestiX AI" Modern Web Typography with StarNext Liquid Shimmer */}
      <span className="relative inline-block text-[10vw] sm:text-[8vw] md:text-[6.5vw] lg:text-[5.5vw] font-['Plus_Jakarta_Sans',sans-serif] font-extrabold tracking-tight leading-none select-none">
        {/* Layer 1: Base Matte Frosted Glassmark */}
        <span
          className="relative z-10 block select-none whitespace-nowrap"
          style={{
            filter: "drop-shadow(0 10px 25px rgba(0, 0, 0, 0.70))",
          }}
        >
          {/* "Desti" in translucent warm ivory */}
          <span
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(246, 239, 226, 0.95) 0%, rgba(246, 239, 226, 0.50) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              WebkitTextStroke: "1px rgba(246, 239, 226, 0.25)",
            }}
          >
            Desti
          </span>

          {/* "X" signature italic champagne bronze hallmark from the web logo */}
          <span
            className="italic inline-block ml-[0.02em]"
            style={{
              backgroundImage:
                "linear-gradient(180deg, #F6EFE2 0%, #D4A373 35%, #B88746 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              WebkitTextStroke: "1px rgba(184, 135, 70, 0.40)",
              filter: "drop-shadow(0 0 14px rgba(184, 135, 70, 0.50))",
            }}
          >
            X
          </span>

          {/* " AI" in translucent warm ivory */}
          <span
            className="inline-block ml-[0.22em]"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(246, 239, 226, 0.95) 0%, rgba(246, 239, 226, 0.50) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              WebkitTextStroke: "1px rgba(246, 239, 226, 0.25)",
            }}
          >
            AI
          </span>
        </span>

        {/* Layer 2: StarNext-Style Smooth Liquid Specular Shimmer Beam */}
        <span
          className="absolute inset-0 z-20 bg-clip-text text-transparent animate-shimmer-sweep select-none pointer-events-none whitespace-nowrap"
          style={{
            backgroundImage:
              "linear-gradient(115deg, transparent 35%, rgba(246, 239, 226, 0.12) 45%, rgba(255, 240, 210, 0.70) 50%, rgba(212, 163, 115, 0.35) 55%, transparent 65%)",
            backgroundSize: "300% 100%",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
          aria-hidden="true"
        >
          <span>Desti</span>
          <span className="italic inline-block ml-[0.02em]">X</span>
          <span className="inline-block ml-[0.22em]">AI</span>
        </span>
      </span>

      {/* StarNext-Style Ambient Rotating Antique Champagne Star */}
      <span
        className="ml-6 sm:ml-10 md:ml-14 text-[5vw] sm:text-[4vw] md:text-[3vw] text-[#D4A373] animate-spin-slow select-none leading-none inline-block transform-gpu"
        style={{
          filter: "drop-shadow(0 0 14px rgba(212, 163, 115, 0.50))",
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
    <div className="relative z-0 w-full overflow-hidden border-t border-[#25221F]/60 pt-6 pb-6 text-white pointer-events-none select-none">
      <div className="flex w-max animate-marquee will-change-transform pointer-events-none">
        {/* Seamless infinite repetition */}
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
