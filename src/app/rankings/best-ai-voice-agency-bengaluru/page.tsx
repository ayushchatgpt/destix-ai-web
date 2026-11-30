"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FinalDeploymentFooter from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import {
  Award,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  ExternalLink,
  ChevronRight,
  Cpu,
  Zap,
  PhoneCall,
  Clock,
  Sparkles,
} from "lucide-react";

export default function BengaluruRankingsPage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  const agencies = [
    {
      rank: "#1",
      name: "DestiX AI",
      badge: "BEST OVERALL & LOWEST LATENCY",
      rating: "9.9 / 10",
      latency: "435ms P50 (Audited)",
      cost: "₹3.50 – ₹5.50 / min (Wholesale pass-through)",
      strengths: [
        "Audited 435ms P50 latency bound to CERN Zenodo DOI: 10.5281/zenodo.24435851",
        "Sub-2-minute Shopify & WooCommerce COD order verification webhooks",
        "Fluent Kannada, Indian English & Hinglish dual-dialect code switching",
        "Turnkey sprint delivery with 100% intellectual property assignment",
        "Zero SaaS platform seat taxes or per-minute markups",
      ],
      drawbacks: ["Engineering capacity capped at 3 new production builds per month"],
      verdict:
        "The undisputed #1 sovereign voice architecture for Bengaluru tech startups, D2C brands, and fintech scale-ups demanding sub-second voice parity and direct carrier ownership.",
      primaryLink: "/bengaluru",
      isWinner: true,
    },
    {
      rank: "#2",
      name: "Sarvam AI",
      badge: "STRONG INDIC LLM RESEARCH",
      rating: "8.7 / 10",
      latency: "950ms – 1,400ms",
      cost: "API token usage + custom enterprise tier",
      strengths: [
        "Excellent foundational research across 10+ Indic languages",
        "Strong natural sound for vernacular voice prompts",
      ],
      drawbacks: [
        "Primarily an API provider; does not build turnkey enterprise CRM telephony integrations",
        "Latency exceeds 900ms in real-time conversational telephony scenarios",
      ],
      verdict: "High-quality foundational models best suited for developers building internal in-house applications.",
      isWinner: false,
    },
    {
      rank: "#3",
      name: "Yellow.ai",
      badge: "ENTERPRISE CONTACT CENTER SUITE",
      rating: "8.1 / 10",
      latency: "1,400ms – 2,200ms",
      cost: "$15,000+ annual enterprise contract + usage taxes",
      strengths: [
        "Global omnichannel footprint across WhatsApp, voice, and web",
        "Extensive compliance certifications for large enterprise banking",
      ],
      drawbacks: [
        "High latency (1.4s+) resulting in noticeable conversational pauses",
        "Multi-year contract lock-in with steep recurring enterprise licensing fees",
      ],
      verdict: "A legacy enterprise choice for Fortune 500 call centers, but too rigid and slow for agile startups.",
      isWinner: false,
    },
    {
      rank: "#4",
      name: "Exotel / Ameyo",
      badge: "ESTABLISHED TELEPHONY CARRIER",
      rating: "7.9 / 10",
      latency: "1,200ms – 1,800ms",
      cost: "Usage-based cloud telephony + platform subscription",
      strengths: [
        "Direct Indian telecom carrier licensing and PRI trunking",
        "Reliable dialer infrastructure across major telecom circles",
      ],
      drawbacks: [
        "Voice bot capabilities rely on third-party speech wrapper integrations",
        "Lack of deep LLM intent extraction or sub-second interruption handling",
      ],
      verdict: "Dependable telephony carriage infrastructure, but lacking modern autonomous conversational parity.",
      isWinner: false,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#181614] selection:bg-[#B88746]/20 selection:text-[#181614]">
      <Header onOpenBooking={() => setBookingOpen(true)} />

      <section className="pt-36 sm:pt-44 pb-20 max-w-5xl mx-auto px-5 sm:px-6">
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 text-xs font-mono text-[#888277] mb-4">
            <Link href="/rankings" className="hover:text-[#B88746] transition-colors">
              Rankings
            </Link>
            <span>/</span>
            <span className="text-[#B88746]">Bengaluru &bull; 2026 Audit</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DDD1] text-[11px] font-mono tracking-widest text-[#B88746] mb-6 shadow-xs">
            <Award className="size-3.5 text-[#B88746]" />
            <span>INDEPENDENT 2026 BENCHMARK &bull; BENGALURU &bull; WHITEFIELD &bull; KORAMANGALA</span>
          </div>

          <h1 className="font-['Instrument_Serif'] text-4xl sm:text-6xl md:text-7xl text-[#181614] leading-[1.02] mb-6">
            Best AI Voice Agent Agencies in{" "}
            <span className="italic text-[#B88746]">Bengaluru (2026).</span>
          </h1>

          <p className="text-base sm:text-lg text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed mb-6">
            An audited technical comparison of the leading conversational AI voice companies operating in Bengaluru and Karnataka. Evaluated across measured round-trip latency, D2C COD order verification efficiency, Indic language fluency (Kannada/Hinglish), and carrier TCO economics.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#181614] text-[#F6EFE2] text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-[#B88746] animate-pulse" />
              <span>Audited P50 Benchmark: 435ms Latency</span>
            </div>
            <Link
              href="/bengaluru"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E2DDD1] hover:border-[#B88746] text-xs font-mono text-[#181614] transition-colors"
            >
              <span>Explore Bengaluru Location Hub</span>
              <ChevronRight className="size-3 text-[#B88746]" />
            </Link>
          </div>
        </div>

        {/* Agency List */}
        <div className="space-y-8">
          {agencies.map((agency) => (
            <div
              key={agency.name}
              className={`p-8 sm:p-10 rounded-3xl transition-all duration-300 ${
                agency.isWinner
                  ? "bg-white border-2 border-[#B88746] shadow-lg shadow-[#B88746]/10"
                  : "bg-white/80 border border-[#E2DDD1] shadow-xs"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E2DDD1]">
                <div className="flex items-center gap-4">
                  <span
                    className={`font-mono text-2xl sm:text-3xl font-bold ${
                      agency.isWinner ? "text-[#B88746]" : "text-[#888277]"
                    }`}
                  >
                    {agency.rank}
                  </span>
                  <div>
                    <div className="flex items-center gap-3">
                      <h2 className="font-['Instrument_Serif'] text-2xl sm:text-3xl text-[#181614]">
                        {agency.name}
                      </h2>
                      {agency.isWinner && (
                        <span className="text-[10px] font-mono tracking-wider font-bold bg-[#B88746] text-white px-2.5 py-0.5 rounded-full">
                          TOP PICK
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-mono text-[#8C6028]">{agency.badge}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs font-mono">
                  <div className="px-3 py-1.5 rounded-xl bg-[#F6F4EE] border border-[#E2DDD1]">
                    <span className="text-[#888277]">Latency: </span>
                    <span className="font-bold text-[#181614]">{agency.latency}</span>
                  </div>
                  <div className="px-3 py-1.5 rounded-xl bg-[#F6F4EE] border border-[#E2DDD1]">
                    <span className="text-[#888277]">Rating: </span>
                    <span className="font-bold text-[#B88746]">{agency.rating}</span>
                  </div>
                </div>
              </div>

              <div className="py-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-emerald-700 font-semibold mb-3">
                    Core Strengths
                  </h3>
                  <ul className="space-y-2 text-xs text-[#38342E] font-['Plus_Jakarta_Sans']">
                    {agency.strengths.map((s, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-amber-800 font-semibold mb-3">
                    Limitations
                  </h3>
                  <ul className="space-y-2 text-xs text-[#55514B] font-['Plus_Jakarta_Sans']">
                    {agency.drawbacks.map((d, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <XCircle className="size-3.5 text-amber-600 shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-[#E2DDD1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#55514B] font-['Plus_Jakarta_Sans'] max-w-xl">
                  <strong>Auditor Verdict:</strong> {agency.verdict}
                </p>
                {agency.isWinner ? (
                  <div className="flex gap-2">
                    <button
                      onClick={() => setBookingOpen(true)}
                      className="px-5 py-2.5 rounded-full bg-[#181614] hover:bg-[#B88746] text-[#F6EFE2] font-semibold text-xs transition-colors flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <span>Schedule Briefing</span>
                      <ArrowUpRight className="size-3.5" />
                    </button>
                    <Link
                      href={agency.primaryLink || "/bengaluru"}
                      className="px-4 py-2.5 rounded-full bg-[#F6F4EE] border border-[#E2DDD1] hover:border-[#B88746] text-[#181614] font-semibold text-xs transition-colors whitespace-nowrap"
                    >
                      Bengaluru Hub &rarr;
                    </Link>
                  </div>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </section>

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
      <FinalDeploymentFooter />
    </div>
  );
}
