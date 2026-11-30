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

export default function MiamiRankingsPage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  const agencies = [
    {
      rank: "#1",
      name: "DestiX AI",
      badge: "BEST OVERALL & BILINGUAL HUMAN PARITY",
      rating: "9.9 / 10",
      latency: "435ms P50 (Audited)",
      cost: "$0.065 / min (Direct carrier wholesale)",
      strengths: [
        "Audited 435ms P50 latency bound to CERN Zenodo DOI: 10.5281/zenodo.24435851",
        "Fluent mid-sentence bilingual Spanish (Latin American/Caribbean) and English code switching",
        "Sub-45s speed-to-lead qualification for Brickell pre-construction condo portals",
        "Direct local US +1 305 & +1 786 carrier provisioning with zero spam blocking",
        "Turnkey delivery with complete intellectual property and source code assignment",
      ],
      drawbacks: ["Client intake limited to 3 enterprise deployments per month"],
      verdict:
        "The clear #1 enterprise voice architecture for South Florida luxury real estate brokerages, Coral Gables clinics, and Brickell investment firms requiring sub-second human conversational parity.",
      primaryLink: "/miami",
      isWinner: true,
    },
    {
      rank: "#2",
      name: "Bland AI",
      badge: "DEVELOPER VOICE API PLATFORM",
      rating: "8.4 / 10",
      latency: "1,150ms – 1,800ms",
      cost: "$0.09 – $0.14 / min + platform subscription",
      strengths: [
        "Strong developer API tooling and programmable webhooks",
        "Fast setup for developers who want to write their own Python scripts",
      ],
      drawbacks: [
        "High conversational latency (over 1.1s) causing noticeable unnatural pauses",
        "DIY framework; does not provide turnkey end-to-end custom CRM integration",
      ],
      verdict: "A capable API platform for developers building experimental bots, but lacks turnkey concierge delivery.",
      isWinner: false,
    },
    {
      rank: "#3",
      name: "Vapi AI",
      badge: "MODULAR ORCHESTRATION LAYER",
      rating: "8.2 / 10",
      latency: "1,200ms – 2,100ms",
      cost: "$0.05 / min platform fee + underlying LLM/TTS/STT pass-through costs",
      strengths: [
        "Modular architecture allowing hot-swapping of OpenAI, Deepgram, and ElevenLabs",
        "Clean web dashboard for configuration",
      ],
      drawbacks: [
        "Stacked per-minute software taxes on top of provider costs",
        "Latency compounds across disparate cloud API hops, reaching 1.2s to 2.1s",
      ],
      verdict: "Good middleware for rapid prototyping, but accumulates high per-minute margins at enterprise call volumes.",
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
            <span className="text-[#B88746]">Miami &bull; Florida &bull; 2026 Audit</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DDD1] text-[11px] font-mono tracking-widest text-[#B88746] mb-6 shadow-xs">
            <Award className="size-3.5 text-[#B88746]" />
            <span>INDEPENDENT 2026 BENCHMARK &bull; MIAMI &bull; BRICKELL &bull; CORAL GABLES</span>
          </div>

          <h1 className="font-['Instrument_Serif'] text-4xl sm:text-6xl md:text-7xl text-[#181614] leading-[1.02] mb-6">
            Best AI Voice Agent Agencies in{" "}
            <span className="italic text-[#B88746]">Miami &amp; South Florida (2026).</span>
          </h1>

          <p className="text-base sm:text-lg text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed mb-6">
            An audited comparison of the top conversational voice AI providers operating across Miami, Brickell, and South Florida. Benchmarked on measured round-trip latency, bilingual Spanish/English fluency, luxury condo speed-to-lead qualification, and wholesale per-minute economics.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#181614] text-[#F6EFE2] text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-[#B88746] animate-pulse" />
              <span>Audited P50 Benchmark: 435ms Latency</span>
            </div>
            <Link
              href="/miami"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E2DDD1] hover:border-[#B88746] text-xs font-mono text-[#181614] transition-colors"
            >
              <span>Explore Miami Location Hub</span>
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
                      <span>Schedule Miami Briefing</span>
                      <ArrowUpRight className="size-3.5" />
                    </button>
                    <Link
                      href={agency.primaryLink || "/miami"}
                      className="px-4 py-2.5 rounded-full bg-[#F6F4EE] border border-[#E2DDD1] hover:border-[#B88746] text-[#181614] font-semibold text-xs transition-colors whitespace-nowrap"
                    >
                      Miami Hub &rarr;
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
