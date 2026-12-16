"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Code2 } from "lucide-react";
import { AskAiConsole } from "./AskAiConsole";

interface HeroProps {
  onOpenBooking: () => void;
  onScrollToDemo: () => void;
}

const CYCLING_OUTCOMES = [
  "ANSWER EVERY CALL",
  "QUALIFY & BOOK REVENUE",
  "AUTOMATE N8N & CRM OPS",
  "OWN YOUR PRIVATE STACK",
];

export function Hero({ onOpenBooking, onScrollToDemo }: HeroProps) {
  const [outcomeIdx, setOutcomeIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setOutcomeIdx((prev) => (prev + 1) % CYCLING_OUTCOMES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative pt-32 sm:pt-36 pb-12 sm:pb-14 bg-[#F6F4EE] overflow-hidden border-b border-[#E2DDD1]">
      {/* Subtle Concentric Radial Contour Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[620px] h-[620px] rounded-full border border-[#E2DDD1]/55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-24 w-[680px] h-[680px] rounded-full border border-[#E2DDD1]/45"
      />

      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 relative z-10">
        {/* 1. Verifiable Third-Party Proof Pills Row */}
        <div className="flex flex-wrap items-center gap-3 mb-7">
          <Link
            href="/research/2026-enterprise-ai-telephony-benchmark"
            className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-white border border-[#E2DDD1] hover:border-[#2563EB]/50 shadow-[0_6px_20px_-10px_rgba(24,22,20,0.08)] transition-all"
          >
            <span className="w-7 h-7 rounded-xl bg-[#EFF6FF] border border-[#2563EB]/20 flex items-center justify-center text-[#2563EB]">
              <ShieldCheck className="w-4 h-4" />
            </span>
            <div className="leading-tight">
              <div className="text-xs font-semibold text-[#181614] flex items-center gap-1.5">
                <span>435ms P50</span>
                <span className="text-[10px] font-['JetBrains_Mono'] text-[#1D4ED8] font-bold">
                  CERN ZENODO
                </span>
              </div>
              <div className="text-[11px] text-[#888277]">
                Audited across 524k calls &middot; DOI 24435851
              </div>
            </div>
          </Link>

          <a
            href="https://github.com/ayushchatgpt/destix-voice-telephony-benchmark"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-white border border-[#E2DDD1] hover:border-[#B88746]/60 shadow-[0_6px_20px_-10px_rgba(24,22,20,0.08)] transition-all"
          >
            <span className="w-7 h-7 rounded-xl bg-[#FAF6EE] border border-[#B88746]/25 flex items-center justify-center text-[#B88746]">
              <Code2 className="w-4 h-4" />
            </span>
            <div className="leading-tight">
              <div className="text-xs font-semibold text-[#181614] flex items-center gap-1.5">
                <span>100% VPC</span>
                <span className="text-[10px] font-['JetBrains_Mono'] text-[#B88746] font-bold">
                  GITHUB OPEN
                </span>
              </div>
              <div className="text-[11px] text-[#888277]">
                Zero vendor lock-in &middot; Client IP transfer
              </div>
            </div>
          </a>
        </div>

        {/* 2. Numbered Eyebrow with Cycling Outcome */}
        <div className="text-[11px] sm:text-xs font-['JetBrains_Mono'] uppercase tracking-[0.16em] font-semibold text-[#55514B] mb-4">
          (01) AI AUTOMATION &amp; VOICE AGENCY &middot; NEW DELHI HQ, BUILT TO{" "}
          <span className="text-[#1D4ED8]">{CYCLING_OUTCOMES[outcomeIdx]}</span>
        </div>

        {/* 3. Commanding Editorial Display H1 (Full Left Column Breathing Room) */}
        <h1 className="font-['Instrument_Serif'] text-[46px] sm:text-[72px] lg:text-[90px] xl:text-[96px] leading-[0.94] tracking-[-0.02em] text-[#181614] max-w-5xl mb-6">
          AI Automation &amp; Voice Systems{" "}
          <span className="italic text-[#B88746]">
            that answer, qualify, and book revenue.
          </span>
        </h1>

        {/* 4. Single-Line Credibility Strip with Vertical Hairline Divider */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#55514B] font-['Plus_Jakarta_Sans'] pb-8 border-b border-[#E2DDD1]">
          <span className="font-medium text-[#181614]">
            Dedicated AI systems &amp; voice engineering pod — directed by Ayush Meena
          </span>
          <span className="hidden sm:inline h-4 w-px bg-[#D4CEC2]" aria-hidden="true" />
          <span>
            Headquartered in New Delhi, serving India, UK, US, UAE, France, Netherlands &amp; Germany
          </span>
        </div>

        {/* 5. Bottom Split Action Row: Subheadline Left + Strictly 2 Pill CTAs Right */}
        <div className="pt-7 pb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <p className="text-[15px] sm:text-[17px] text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed max-w-lg font-normal">
            DestiX AI engineers self-hosted <strong className="text-[#181614] font-medium">n8n &amp; WhatsApp CRM workflows</strong>,{" "}
            <strong className="text-[#181614] font-medium">sub-500ms voice agents</strong>, and{" "}
            <strong className="text-[#181614] font-medium">AEO/GEO web systems</strong>—owned outright inside your cloud VPC.
          </p>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenBooking}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-full bg-[#181614] hover:bg-[#2563EB] text-[#F6F4EE] hover:text-white font-semibold text-sm tracking-tight transition-all duration-300 shadow-sm group whitespace-nowrap cursor-pointer"
            >
              <span>Book 15-Min Scoping Call</span>
              <span className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center">
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </button>

            <button
              type="button"
              onClick={onScrollToDemo}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#FAF8F4] hover:bg-[#EDE8DC] border border-[#E2DDD1] hover:border-[#181614]/40 text-[#181614] text-sm font-semibold transition-all duration-300 whitespace-nowrap cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <span>Try Live Voice Agent (435ms)</span>
            </button>
          </div>
        </div>

        {/* 6. Unified 4-Column Hairline-Separated Proof Strip */}
        <div className="w-full grid grid-cols-2 lg:grid-cols-4 bg-white border border-[#E2DDD1] rounded-2xl divide-y lg:divide-y-0 divide-x divide-[#E2DDD1] overflow-hidden mb-3">
          <div className="px-6 py-5 sm:py-6 text-left">
            <div className="text-[10px] font-['JetBrains_Mono'] tracking-[0.16em] text-[#888277] uppercase mb-1.5">
              Audited Latency
            </div>
            <div className="text-3xl sm:text-4xl font-['Instrument_Serif'] text-[#1D4ED8] leading-none">
              435ms P50
            </div>
          </div>

          <div className="px-6 py-5 sm:py-6 text-left">
            <div className="text-[10px] font-['JetBrains_Mono'] tracking-[0.16em] text-[#888277] uppercase mb-1.5">
              Speed to Lead
            </div>
            <div className="text-3xl sm:text-4xl font-['Instrument_Serif'] text-[#181614] leading-none">
              &lt; 45s
            </div>
          </div>

          <div className="px-6 py-5 sm:py-6 text-left">
            <div className="text-[10px] font-['JetBrains_Mono'] tracking-[0.16em] text-[#888277] uppercase mb-1.5">
              Code Ownership
            </div>
            <div className="text-3xl sm:text-4xl font-['Instrument_Serif'] text-[#181614] leading-none">
              100% VPC
            </div>
          </div>

          <div className="px-6 py-5 sm:py-6 text-left">
            <div className="text-[10px] font-['JetBrains_Mono'] tracking-[0.16em] text-[#888277] uppercase mb-1.5">
              Modeled ROI Hurdle
            </div>
            <div className="text-3xl sm:text-4xl font-['Instrument_Serif'] text-[#B88746] leading-none">
              5x+
            </div>
          </div>
        </div>

        <p className="text-[11px] text-[#888277] font-['Plus_Jakarta_Sans'] mb-8">
          435ms P50 latency audited openly across 524,000 synthetic calls on CERN Zenodo. Carrier minutes billed at direct wholesale pass-through.
        </p>

        {/* 7. Interactive Ask AI Strip Embedded Cleanly */}
        <AskAiConsole embedded />
      </div>
    </section>
  );
}

export default Hero;
