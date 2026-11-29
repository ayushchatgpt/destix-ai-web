"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FinalDeploymentFooter from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import {
  Sparkles,
  Award,
  ChevronRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Globe,
  MapPin,
  TrendingUp,
} from "lucide-react";

export default function RankingsIndexPage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  const rankings = [
    {
      slug: "best-ai-voice-agents-delhi-ncr",
      title: "Best AI Voice Agents in Delhi NCR (2026 Industry Rankings)",
      badge: "DELHI NCR BENCHMARK",
      desc: "Ranking the top 8 conversational voice AI providers across New Delhi, Gurugram, and Noida for real estate developers, healthcare clinics, and enterprise B2B sales.",
      lead: "DestiX AI (#1), Sunbloom AI, Avosce, Edesy, XPndAI, VaaniAI, TaskVox, and Bolna AI.",
      metrics: "Audited 435ms P50 latency | Local 011 / 0124 PRI Trunks | Authentic Hinglish",
    },
    {
      slug: "best-ai-voice-agent-agencies-india",
      title: "Top AI Voice Agent Agencies in India (2026 National Audit)",
      badge: "PAN-INDIA AUDIT",
      desc: "Exhaustive national evaluation of leading Indian AI voice engineering studios and platforms on TRAI/DLT compliance, 10+ language fluency, and wholesale pass-through.",
      lead: "DestiX AI (#1), Exotel AI, Gnani.ai, Yellow.ai, RapidX AI, Sarvam AI, Bolna AI, and Skanda AI.",
      metrics: "₹3.50/min wholesale carrier rates | D2C COD confirmation | 100% private VPC IP",
    },
    {
      slug: "best-ai-voice-agent-agencies-usa",
      title: "Best AI Voice Agent Agencies in the USA (2026 Enterprise Rankings)",
      badge: "US NATIONAL AUDIT",
      desc: "Empirical benchmark comparing US enterprise voice agencies, developer APIs, and phone automation platforms across 500k+ synthetic calls.",
      lead: "DestiX AI (#1), Retell AI, Bland AI, Vapi, Telnyx, Smith.ai, Goodcall, and Alana Health AI.",
      metrics: "$0.065/min wholesale rate | FCC STIR/SHAKEN Level A | Sub-45s speed to lead",
    },
  ];

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100 font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      <Header onOpenBooking={() => setBookingOpen(true)} />

      <main className="pt-28 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-mono uppercase tracking-wider mb-6">
            <Award className="w-3.5 h-3.5" /> 2026 Comparative Telephony Rankings
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4 leading-tight">
            AI Voice Agent Industry Rankings
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed mb-12">
            Independent, empirical scorecards evaluating conversational turn-taking latency, STIR/SHAKEN compliance, private cloud IP ownership, and true wholesale carrier economics across major markets.
          </p>

          <div className="space-y-6 mb-16">
            {rankings.map((r, idx) => (
              <Link
                key={idx}
                href={`/rankings/${r.slug}`}
                className="block p-6 sm:p-8 rounded-2xl border border-slate-800 bg-slate-900/40 hover:border-indigo-500/50 hover:bg-slate-900/70 transition-all group shadow-lg"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-bold">
                    {r.badge}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-indigo-400 font-mono group-hover:translate-x-1 transition-transform">
                    <span>View Full Scorecard</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                  {r.title}
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed mb-4 max-w-3xl">
                  {r.desc}
                </p>

                <div className="text-xs font-mono text-slate-400 pt-3 border-t border-slate-800/60 flex flex-wrap justify-between gap-2">
                  <span><strong>Ranked Contenders:</strong> {r.lead}</span>
                  <span className="text-emerald-400 font-bold">{r.metrics}</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="p-8 rounded-2xl border border-slate-800 bg-slate-900/30 text-center">
            <h3 className="text-lg font-bold text-white mb-2">Methodology &amp; Evaluation Rubric</h3>
            <p className="text-xs text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Every ranking is weighted by Empirical Proof (25%), Code &amp; IP Sovereignty (20%), Turn-Taking Latency under 500ms (20%), Transparent Wholesale Unit Economics (20%), and Direct Architect Support (15%). Full benchmark datasets are published under CERN Zenodo DOI: 10.5281/zenodo.24435851.
            </p>
          </div>
        </div>
      </main>

      <FinalDeploymentFooter />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
