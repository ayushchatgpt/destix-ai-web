"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { FinalDeploymentFooter } from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import { Award, ArrowUpRight } from "lucide-react";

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
    {
      slug: "best-ai-voice-agency-mumbai",
      title: "Best AI Voice Agent Agencies in Mumbai (2026 Industry Rankings)",
      badge: "MUMBAI BENCHMARK",
      desc: "Comprehensive evaluation of conversational voice AI providers across BKC, Bandra, Worli, and Thane on MahaRERA compliance, Marathi/Hindi fluency, and 022 landline PRI trunks.",
      lead: "DestiX AI (#1), Rootle, Ch.AI Labs, Haptik, Navana.ai, RapidX AI, Bolna AI, and Yellow.ai.",
      metrics: "Audited 435ms P50 latency | +91 022 Mumbai PRI Trunks | ₹3.50/min wholesale",
    },
    {
      slug: "best-ai-voice-agency-uk-london",
      title: "Best AI Voice Agent Companies in London & UK (2026 Rankings)",
      badge: "UK & LONDON AUDIT",
      desc: "Empirical scorecard evaluating conversational turn-taking latency, Ofcom compliance, and UK GDPR Article 22 data sovereignty across Mayfair, Knightsbridge, and Canary Wharf.",
      lead: "DestiX AI (#1), PolyAI, Synthflow AI, Connex One, Vapi, Bland AI, Dialpad AI, and Retell AI.",
      metrics: "Audited 435ms latency | +44 20 London DIDs | £0.045/min wholesale pass-through",
    },
    {
      slug: "best-ai-voice-agency-bengaluru",
      title: "Best AI Voice Agent Agencies in Bengaluru (2026 Rankings)",
      badge: "BENGALURU TECH AUDIT",
      desc: "Ranking the top AI voice providers across Whitefield, Koramangala, and HSR Layout for D2C COD verification, fintech KYC, and startup demo qualification.",
      lead: "DestiX AI (#1), Sarvam AI, Yellow.ai, Exotel, Bolna, RapidX AI, Gnani.ai, and Vernacular.ai.",
      metrics: "Audited 435ms P50 latency | Shopify COD Webhook | Native Kannada / Hinglish",
    },
    {
      slug: "best-ai-voice-agency-dubai-uae",
      title: "Best AI Voice Agent Agencies in Dubai & UAE (2026 Rankings)",
      badge: "DUBAI & UAE BENCHMARK",
      desc: "Evaluation of conversational AI voice providers across Downtown, DIFC, and Palm Jumeirah for luxury real estate lead qualification and clinic reception.",
      lead: "DestiX AI (#1), Callgear, Yellow.ai Middle East, and WebEngage.",
      metrics: "Audited 435ms latency | Sub-45s Speed to Lead | AED 0.25/min carrier pass-through",
    },
    {
      slug: "best-ai-voice-agency-miami-florida",
      title: "Best AI Voice Agent Agencies in Miami & South Florida (2026 Rankings)",
      badge: "MIAMI & FLORIDA BENCHMARK",
      desc: "Independent evaluation of voice AI agencies for Brickell condo developments, Coral Gables clinics, and bilingual Spanish/English commerce.",
      lead: "DestiX AI (#1), Bland AI, Vapi, and Retell AI.",
      metrics: "Audited 435ms latency | Bilingual Spanish / English | $0.065/min carrier rate",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#181614] flex flex-col selection:bg-[#B88746]/20">
      <Header onOpenBooking={() => setBookingOpen(true)} />

      <main className="flex-1 pt-32 pb-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAE6DD] border border-[#DCD6C9] text-xs font-['JetBrains_Mono'] text-[#B88746] font-semibold uppercase tracking-wider mb-6">
            <Award className="w-3.5 h-3.5 text-[#B88746]" />
            2026 Comparative Telephony Rankings
          </div>

          <h1 className="font-['Instrument_Serif'] text-4xl sm:text-6xl md:text-7xl text-[#181614] tracking-tight leading-[1.05] mb-6">
            AI Voice Agent <span className="italic text-[#B88746]">Industry Rankings</span>
          </h1>
          <p className="text-lg sm:text-xl text-[#55514B] max-w-3xl leading-relaxed font-normal mb-12">
            Independent, empirical scorecards evaluating conversational turn-taking latency, STIR/SHAKEN compliance, private cloud IP ownership, and true wholesale carrier economics across major markets.
          </p>

          <div className="space-y-6 mb-16">
            {rankings.map((r, idx) => (
              <Link
                key={idx}
                href={`/rankings/${r.slug}`}
                className="block p-6 sm:p-8 rounded-2xl border border-[#E2DDD1] bg-white hover:border-[#B88746] transition-all group shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-['JetBrains_Mono'] px-3 py-1 rounded-full bg-[#EDE9E0] text-[#B88746] font-bold">
                    {r.badge}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-[#B88746] font-['JetBrains_Mono'] font-medium group-hover:translate-x-1 transition-transform">
                    <span>View Full Scorecard</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                <h2 className="font-['Instrument_Serif'] text-2xl sm:text-3xl text-[#181614] mb-2 group-hover:text-[#B88746] transition-colors">
                  {r.title}
                </h2>
                <p className="text-sm text-[#55514B] leading-relaxed mb-4 max-w-3xl font-normal">
                  {r.desc}
                </p>

                <div className="text-xs font-['JetBrains_Mono'] text-[#888277] pt-4 border-t border-[#E2DDD1] flex flex-wrap justify-between gap-2">
                  <span><strong className="text-[#181614]">Ranked Contenders:</strong> {r.lead}</span>
                  <span className="text-[#B88746] font-bold">{r.metrics}</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="p-8 sm:p-10 rounded-2xl border border-[#E2DDD1] bg-white shadow-sm text-center">
            <h3 className="font-['Instrument_Serif'] text-2xl sm:text-3xl text-[#181614] mb-3">
              Methodology &amp; Evaluation Rubric
            </h3>
            <p className="text-xs sm:text-sm text-[#55514B] max-w-2xl mx-auto leading-relaxed">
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
