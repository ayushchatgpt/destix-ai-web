"use client";

import React from "react";
import { ArrowUpRight, MessageSquare } from "lucide-react";

interface StickyConversionBarProps {
  onOpenBooking: () => void;
}

export function StickyConversionBar({ onOpenBooking }: StickyConversionBarProps) {
  return (
    <aside
      aria-label="Quick Consultation Bar"
      className="fixed bottom-0 inset-x-0 z-40 bg-[#131210]/96 backdrop-blur-xl border-t border-[#2D2824] text-[#F6EFE2] px-3 sm:px-6 py-2.5"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
        {/* Left Region & Scoping Copy */}
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          <p className="text-[11px] sm:text-xs font-['Plus_Jakarta_Sans'] text-[#D8D2C5] truncate">
            <span className="font-semibold text-[#F6EFE2]">
              Serving India, UK, US, UAE &amp; EU
            </span>
            <span className="hidden md:inline text-[#A89F93]">
              {" "}
              &middot; Free 15-min scoping call with Ayush Meena
            </span>
          </p>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="https://wa.me/918319699748?text=Hi%20Ayush%2C%20I%20am%20on%20ayush.company%20and%20would%20like%20to%20scope%20an%20AI%20automation%20or%20voice%20system."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#1F1C18] hover:bg-[#2C2822] border border-[#3A332E] text-[11px] font-['JetBrains_Mono'] text-[#F6EFE2] transition-colors whitespace-nowrap"
          >
            <MessageSquare className="w-3 h-3 text-emerald-400 shrink-0" />
            <span className="hidden sm:inline">WhatsApp +91 83196 99748</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>Book Call</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}

export default StickyConversionBar;
