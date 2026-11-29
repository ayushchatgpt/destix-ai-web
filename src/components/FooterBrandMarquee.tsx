"use client";

import React from "react";

interface EmbossedCharProps {
  char: string;
  isAccent?: boolean;
}

const EmbossedChar: React.FC<EmbossedCharProps> = ({ char, isAccent = false }) => {
  return (
    <span
      className={`relative inline-block text-[16vw] sm:text-[13vw] font-['Instrument_Serif'] font-bold leading-none tracking-tight select-none uppercase ${
        isAccent ? "px-[1.5vw] text-[#B88746]" : ""
      }`}
    >
      {/* 1. Base 3D Extrusion Shadow Layer */}
      <span
        className="absolute inset-0 select-none"
        style={{
          color: "#0B0A08",
          textShadow: `
            0.003em 0.004em 0 rgba(184, 135, 70, 0.45),
            0.006em 0.008em 0 rgba(140, 100, 50, 0.40),
            0.009em 0.012em 0 rgba(100, 70, 35, 0.35),
            0.012em 0.016em 0 rgba(60, 40, 20, 0.30),
            0.022em 0.036em 0.040em rgba(0, 0, 0, 0.70)
          `,
        }}
        aria-hidden="true"
      >
        {char}
      </span>

      {/* 2. Glassmorphic Frosted Body & Specular Bevel Rim */}
      <span
        className="relative block bg-clip-text text-transparent select-none"
        style={{
          WebkitTextStroke: isAccent ? "1px rgba(184, 135, 70, 0.6)" : "1px rgba(255, 255, 255, 0.30)",
          filter: isAccent
            ? "drop-shadow(0 0 16px rgba(184, 135, 70, 0.5))"
            : "drop-shadow(0 -1px 0 rgba(255, 255, 255, 0.40)) drop-shadow(0 0 16px rgba(184, 135, 70, 0.20))",
          backgroundImage: isAccent
            ? "linear-gradient(160deg, #D4A373 0%, #B88746 50%, #8C6432 100%)"
            : `linear-gradient(160deg,
                rgba(255, 255, 255, 0.35) 0%,
                rgba(255, 255, 255, 0.12) 30%,
                rgba(255, 255, 255, 0.03) 55%,
                rgba(255, 255, 255, 0.09) 80%,
                rgba(255, 255, 255, 0.22) 100%
              )`,
        }}
      >
        {char}
      </span>

      {/* 3. Animated Specular Shimmer Beam */}
      <span
        className="absolute inset-0 bg-clip-text text-transparent animate-text-shimmer select-none pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(115deg,
            transparent 38%,
            rgba(255, 255, 255, 0.15) 44%,
            rgba(255, 255, 255, 0.75) 49%,
            rgba(255, 255, 255, 0.20) 53%,
            transparent 60%
          )`,
          backgroundSize: "300% 100%",
        }}
        aria-hidden="true"
      >
        {char}
      </span>
    </span>
  );
};

export const FooterBrandMarquee: React.FC = () => {
  const brandPhrase = "DESTIX AI • SOVEREIGN VOICE TELEPHONY • ";

  return (
    <div className="relative z-0 w-full overflow-hidden bg-gradient-to-b from-[#131210] via-[#0E0D0B] to-[#080706] text-white pt-8 pb-4 border-t border-[#1F1C19]">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copyIndex) => (
          <div key={copyIndex} className="flex shrink-0 items-center">
            {brandPhrase.split("").map((c, i) => (
              <EmbossedChar key={i} char={c} isAccent={c === "•"} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FooterBrandMarquee;
