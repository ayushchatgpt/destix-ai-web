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

export default function DubaiRankingsPage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  const agencies = [
    {
      rank: "#1",
      name: "DestiX AI",
      badge: "BEST OVERALL & LUXURY REAL ESTATE PARITY",
      rating: "9.9 / 10",
      latency: "435ms P50 (Audited)",
      cost: "AED 0.25 / min (Direct carrier pass-through)",
      strengths: [
        "Sub-45s speed-to-lead for international buyer inquiries from portal ads",
        "Fluent Gulf Arabic and Transatlantic English dual-dialect code switching",
        "Coupled with high-conversion 3D WebGL digital showroom storefronts",
        "Direct +971 local Dubai & Abu Dhabi virtual DID carrier provisioning",
        "Turnkey delivery with full intellectual property assignment",
      ],
      drawbacks: ["Strict onboarding vetting (Max 3 enterprise client sprints per month)"],
      verdict:
        "The undisputed premier choice for prime Dubai real estate developers (Emaar, Damac, Sobha corridors) and DIFC wealth management desks requiring zero-latency human parity.",
      primaryLink: "/dubai",
      isWinner: true,
    },
    {
      rank: "#2",
      name: "Callgear UAE",
      badge: "ESTABLISHED TELEPHONY & CALL TRACKING",
      rating: "8.3 / 10",
      latency: "1,100ms – 1,600ms",
      cost: "Monthly subscription + per-minute call rates",
      strengths: [
        "Strong call tracking and attribution for property marketing agencies",
        "Extensive presence in the UAE and MENA region",
      ],
      drawbacks: [
        "Traditional IVR and simple automated call dispatch; lacks autonomous LLM reasoning",
        "Does not handle spontaneous caller interruption handling",
      ],
      verdict: "Great for call tracking and basic PBX forwarding, but not an autonomous conversational voice agent.",
      isWinner: false,
    },
    {
      rank: "#3",
      name: "Yellow.ai Middle East",
      badge: "ENTERPRISE BFSI OMNICHANNEL",
      rating: "8.0 / 10",
      latency: "1,500ms – 2,400ms",
      cost: "High annual SaaS license ($20k+) + implementation taxes",
      strengths: [
        "Established enterprise vendor for Middle Eastern telecommunications and banking",
        "Arabic NLP support across multiple regional dialects",
      ],
      drawbacks: [
        "Noticeable 1.5s+ latency causing unnatural hesitation in voice calls",
        "Heavy software contracts with lengthy 3-to-6 month deployment cycles",
      ],
      verdict: "Suitable for large regional banks, but too costly and slow for fast-paced luxury real estate sales.",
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
            <span className="text-[#B88746]">Dubai &bull; UAE &bull; 2026 Audit</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DDD1] text-[11px] font-mono tracking-widest text-[#B88746] mb-6 shadow-xs">
            <Award className="size-3.5 text-[#B88746]" />
            <span>INDEPENDENT 2026 BENCHMARK &bull; DUBAI &bull; DIFC &bull; PALM JUMEIRAH</span>
          </div>

          <h1 className="font-['Instrument_Serif'] text-4xl sm:text-6xl md:text-7xl text-[#181614] leading-[1.02] mb-6">
            Best AI Voice Agent Agencies in{" "}
            <span className="italic text-[#B88746]">Dubai &amp; UAE (2026).</span>
          </h1>

          <p className="text-base sm:text-lg text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed mb-6">
            An audited industry review of the leading conversational AI voice companies operating in Dubai and the UAE. Evaluated on prime real estate speed-to-lead qualification (&lt;45s), Gulf Arabic/English acoustic parity, sub-500ms latency, and local UAE carrier compliance.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#181614] text-[#F6EFE2] text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-[#B88746] animate-pulse" />
              <span>Audited P50 Benchmark: 435ms Latency</span>
            </div>
            <Link
              href="/dubai"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E2DDD1] hover:border-[#B88746] text-xs font-mono text-[#181614] transition-colors"
            >
              <span>Explore Dubai Location Hub</span>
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
                      <span>Schedule Dubai Briefing</span>
                      <ArrowUpRight className="size-3.5" />
                    </button>
                    <Link
                      href={agency.primaryLink || "/dubai"}
                      className="px-4 py-2.5 rounded-full bg-[#F6F4EE] border border-[#E2DDD1] hover:border-[#B88746] text-[#181614] font-semibold text-xs transition-colors whitespace-nowrap"
                    >
                      Dubai Hub &rarr;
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
