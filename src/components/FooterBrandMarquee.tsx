"use client";

import React from "react";

const BrandWordBlock: React.FC = () => {
  return (
    <div className="inline-flex items-center shrink-0 mx-8 sm:mx-14 md:mx-20 select-none">
      {/* Monumental Minimalist Architectural Brandmark */}
      <span className="relative inline-block text-[22vw] sm:text-[25vw] font-['Plus_Jakarta_Sans',sans-serif] font-black uppercase tracking-tighter leading-none select-none">
        {/* Layer 1: Translucent Warm Alabaster Gradient & Hairline Architectural Rim */}
        <span
          className="relative block select-none"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(246, 239, 226, 0.16) 0%, rgba(246, 239, 226, 0.04) 70%, transparent 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            WebkitTextStroke: "1px rgba(246, 239, 226, 0.20)",
            filter: "drop-shadow(0 20px 40px rgba(0, 0, 0, 0.65))",
          }}
        >
          DESTIX AI
        </span>

        {/* Layer 2: Subtle Ambient Specular Light Glide */}
        <span
          className="absolute inset-0 bg-clip-text text-transparent animate-text-shimmer select-none pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(115deg, transparent 36%, rgba(246, 239, 226, 0.05) 45%, rgba(246, 239, 226, 0.35) 50%, rgba(197, 160, 89, 0.25) 54%, transparent 64%)",
            backgroundSize: "250% 100%",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
          aria-hidden="true"
        >
          DESTIX AI
        </span>
      </span>

      {/* Muted Antique Champagne Bronze Star Glyph */}
      <span
        className="ml-8 sm:ml-14 md:ml-20 text-[9vw] sm:text-[10vw] text-[#B88746]/40 select-none leading-none inline-block transform-gpu"
        style={{
          filter: "drop-shadow(0 0 20px rgba(184, 135, 70, 0.35))",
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
    <div className="relative z-0 w-full overflow-hidden border-t border-[#25221F]/60 pt-8 pb-4 text-white pointer-events-none select-none">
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
