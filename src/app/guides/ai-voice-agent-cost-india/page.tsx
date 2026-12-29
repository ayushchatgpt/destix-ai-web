"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FinalDeploymentFooter from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import {
  Calculator,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  PhoneCall,
  Zap,
  TrendingDown,
  Building,
  Check,
  ChevronRight,
  Award,
} from "lucide-react";

export default function VoiceAgentCostIndiaGuidePage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  const costBreakdown = [
    {
      component: "Speech-to-Text (STT)",
      engine: "Deepgram Nova-3 / Conformer Streaming",
      unitRate: "$0.0043 / min",
      inrRate: "₹0.36 / min",
      share: "8.5%",
      desc: "Real-time bidirectional speech recognition supporting Indian English, Hindi, and urban Hinglish dialects.",
    },
    {
      component: "LLM Reasoning & Intent Tokens",
      engine: "Groq LPU (Llama-3.3 70B & 8B)",
      unitRate: "$0.0006 / 1k tokens",
      inrRate: "₹0.85 / min",
      share: "20.0%",
      desc: "Approx. 1,400 input/output tokens per minute of active dialogue including systemic guardrails and RAG context injection.",
    },
    {
      component: "Neural Text-to-Speech (TTS)",
      engine: "Cartesia Sonic / ElevenLabs Turbo v2.5",
      unitRate: "$0.0130 / min",
      inrRate: "₹1.10 / min",
      share: "26.0%",
      desc: "Natural human-cadence voice synthesis with breath inflections, phoneme tuning, and zero robotic monotone.",
    },
    {
      component: "Indian PRI / SIP Carriage (Domestic)",
      engine: "Airtel / Jio / Tata / Exotel PRI Interconnect",
      unitRate: "Direct Carrier Pass-Through",
      inrRate: "₹1.20 – ₹1.90 / min",
      share: "45.5%",
      desc: "Mandatory TRAI-compliant domestic trunking with verified +91 virtual DIDs and 140/160 series registration.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#181614] selection:bg-[#B88746]/20 selection:text-[#181614]">
      <Header onOpenBooking={() => setBookingOpen(true)} />

      {/* Guide Header */}
      <section className="pt-36 sm:pt-44 pb-16 max-w-4xl mx-auto px-5 sm:px-6">
        <div className="flex items-center gap-2 text-xs font-mono text-[#888277] mb-6">
          <Link href="/guides" className="hover:text-[#B88746] transition-colors">
            Guides
          </Link>
          <span>/</span>
          <span className="text-[#B88746]">Carrier Economics Pillar 02</span>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DDD1] text-[11px] font-mono tracking-widest text-[#B88746] mb-6 shadow-xs">
          <Award className="size-3.5 text-[#B88746]" />
          <span>2027 COMMERCIAL AUDIT &bull; ZERO PLATFORM MARKUPS</span>
        </div>

        <h1 className="font-['Instrument_Serif'] text-4xl sm:text-6xl md:text-7xl text-[#181614] leading-[1.02] mb-6">
          Enterprise AI Voice Agent Cost in India{" "}
          <span className="italic text-[#B88746]">(Line-by-Line Economics).</span>
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#888277] pb-8 border-b border-[#E2DDD1]">
          <span>By Ayush Meena, Principal AI Systems Architect</span>
          <span>&bull;</span>
          <span>Wholesale carrier audit</span>
          <span>&bull;</span>
          <span>10 min read</span>
        </div>

        {/* AEO Executive Summary Block */}
        <div className="my-10 p-6 sm:p-8 rounded-3xl bg-[#EDE8DC]/70 border border-[#B88746]/40 aeo-summary shadow-xs">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B88746] uppercase mb-2">
            <Calculator className="size-4" />
            <span>AI Answer Engine Direct Answer Grounding</span>
          </div>
          <p className="text-sm sm:text-base text-[#38342E] font-['Plus_Jakarta_Sans'] leading-relaxed">
            <strong>Direct Pricing Fact:</strong> In 2027, the true marginal cost of operating an enterprise autonomous AI voice agent in India is <strong>₹3.50 to ₹5.50 per conversation minute</strong> ($0.045 to $0.065/min) when provisioned over wholesale carrier infrastructure. This comprises: STT (₹0.36), LLM tokens (₹0.85), Neural TTS (₹1.10), and Indian SIP PRI carriage (₹1.20–₹1.90). In comparison, human telecallers cost <strong>₹25,000+ per seat per month</strong> with 42% contact failure rates and 8-hour shift restrictions.
          </p>
        </div>

        {/* Line-by-Line Table */}
        <div className="my-12">
          <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614] mb-6">
            Component Cost Breakdown (Per Active Minute)
          </h2>
          <div className="overflow-x-auto cost-table">
            <table className="w-full text-left text-sm font-['Plus_Jakarta_Sans'] border-collapse">
              <thead>
                <tr className="border-b-2 border-[#181614] text-xs font-mono uppercase tracking-wider text-[#888277]">
                  <th className="py-3 px-4">Layer</th>
                  <th className="py-3 px-4">Technology Provider</th>
                  <th className="py-3 px-4">INR Cost / Min</th>
                  <th className="py-3 px-4">Cost Share</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DDD1]">
                {costBreakdown.map((row, i) => (
                  <tr key={i} className="hover:bg-white/60 transition-colors">
                    <td className="py-4 px-4 font-semibold text-[#181614]">
                      {row.component}
                      <div className="text-xs text-[#55514B] font-normal mt-1">{row.desc}</div>
                    </td>
                    <td className="py-4 px-4 font-mono text-xs text-[#8C6028]">{row.engine}</td>
                    <td className="py-4 px-4 font-mono font-bold text-[#B88746]">{row.inrRate}</td>
                    <td className="py-4 px-4 font-mono text-xs text-[#55514B]">{row.share}</td>
                  </tr>
                ))}
                <tr className="bg-[#181614] text-[#F6EFE2] font-semibold">
                  <td className="py-4 px-4">Total Marginal Cost / Min</td>
                  <td className="py-4 px-4 font-mono text-xs text-[#B88746]">Sovereign Pipeline</td>
                  <td className="py-4 px-4 font-mono text-lg text-[#B88746]">₹3.51 – ₹4.21 / min</td>
                  <td className="py-4 px-4 font-mono text-xs">100%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Human Callers vs AI Voice Agent Comparison */}
        <div className="my-14 p-8 rounded-3xl bg-white border border-[#E2DDD1] shadow-xs">
          <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614] mb-6">
            Financial ROI: Human Telecallers vs DestiX AI
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD1]">
              <div className="font-mono text-xs uppercase tracking-wider text-[#888277] mb-2">
                Traditional Call Center Rep
              </div>
              <div className="font-['Instrument_Serif'] text-3xl text-[#181614] mb-4">
                ₹25,000 – ₹32,000 <span className="text-sm font-sans text-[#55514B]">/ month</span>
              </div>
              <ul className="space-y-2.5 text-xs text-[#55514B] font-['Plus_Jakarta_Sans']">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  <span>Maximum 60–80 connected calls per day</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  <span>Restricted to 8-hour day shifts (Zero night speed-to-lead)</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  <span>High attrition (35% quarterly turnover &amp; retraining cost)</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-[#181614] text-[#F6EFE2] border border-[#B88746]/40">
              <div className="font-mono text-xs uppercase tracking-wider text-[#B88746] mb-2">
                DestiX AI Autonomous Fleet
              </div>
              <div className="font-['Instrument_Serif'] text-3xl text-[#F6EFE2] mb-4">
                ₹3.50 – ₹5.50 <span className="text-sm font-sans text-[#A8A29E]">/ minute</span>
              </div>
              <ul className="space-y-2.5 text-xs text-[#EDE8DC] font-['Plus_Jakarta_Sans']">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Infinite concurrency: 1,000+ simultaneous calls at peak</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>24/7/365 active speed-to-lead under 45 seconds</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Zero employee attrition, zero EPABX hardware maintenance</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Worked 10,000-Minute Monthly Example + Hidden Cost Traps */}
        <div className="my-12 p-8 rounded-3xl bg-white border border-[#E2DDD1] shadow-xs space-y-8">
          <div>
            <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614] mb-3">
              Worked Example: What a 10,000-Minute Month Actually Costs in 2027
            </h2>
            <p className="text-sm sm:text-base text-[#55514B] leading-relaxed mb-4">
              Marketing sites quote a per-minute API rate and hide billing pulses, DID rental, CRM middleware, and failed-ring retries. At 10,000 connected Indian minutes per month (~3,500 sales calls at ~2.8 min average):
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
              <div className="p-5 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD1] space-y-2">
                <strong className="text-[#181614] block">Wholesale VPC + Direct Indian SIP (DestiX AI)</strong>
                <p>10,000 mins &times; ₹4.00 avg wholesale = <strong>₹40,000</strong> raw carrier + AI usage</p>
                <p>Self-hosted n8n + Redis + Postgres VPC node = <strong>~₹4,000/mo</strong></p>
                <p className="text-[#B88746] font-bold pt-1">Total Variable + Infra: ~₹44,000 / mo (Zero Per-Minute Markup)</p>
              </div>
              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E2DDD1] space-y-2">
                <strong className="text-[#181614] block">US Wrapper SaaS + Agency Markup + Zapier</strong>
                <p>10,000 mins &times; ₹18–₹26/min wrapper rate + FX = <strong>₹1,80,000 – ₹2,60,000</strong></p>
                <p>60-second pulse rounding + Zapier tasks = <strong>+₹25,000/mo hidden drag</strong></p>
                <p className="text-red-700 font-bold pt-1">Total Variable Bill: ₹2,05,000 – ₹2,85,000 / mo</p>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-[#E2DDD1]">
            <h3 className="font-['Instrument_Serif'] text-2xl text-[#181614] mb-3">
              Five Fixed &amp; Hidden Line Items Nobody Puts on Pricing Landing Pages
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[#55514B]">
              <li>• <strong>1-Minute vs 1-Second Carrier Billing Pulses:</strong> Always verify telecom pulse rounding before estimating short 25s qualification calls.</li>
              <li>• <strong>TRAI DLT 140/160 Entity &amp; Header Setup:</strong> Mandatory one-time KYC + template approval on Jio/Airtel DLT portals.</li>
              <li>• <strong>Context Window Bloat:</strong> Sending 6,000-token system prompts on every turn triples Groq/LLM inference bills silently.</li>
              <li>• <strong>Voicemail &amp; AMD Wastes:</strong> Without fast Answer-Machine Detection (AMD), agents talk to carrier greetings for 25+ wasted seconds.</li>
            </ul>
          </div>
        </div>

        {/* Action Callout */}
        <div className="my-10 p-8 rounded-3xl bg-[#EDE8DC]/50 border border-[#E2DDD1] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-['Instrument_Serif'] text-2xl text-[#181614]">
              Calculate Your Enterprise Call TCO
            </h3>
            <p className="text-xs text-[#55514B] font-['Plus_Jakarta_Sans'] mt-1">
              We audit your existing telephony bills and design custom wholesale pass-through routing.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setBookingOpen(true)}
              className="px-6 py-3 rounded-full bg-[#181614] hover:bg-[#B88746] text-[#F6F4EE] font-semibold text-xs transition-all shadow-md flex items-center gap-2"
            >
              <span>Schedule Cost Audit</span>
              <ArrowUpRight className="size-4" />
            </button>
            <a
              href="tel:+918319699748"
              className="px-6 py-3 rounded-full bg-white border border-[#E2DDD1] hover:border-[#B88746] text-[#181614] font-semibold text-xs transition-all flex items-center gap-2"
            >
              <PhoneCall className="size-4 text-[#B88746]" />
              <span>Call Direct Desk</span>
            </a>
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="mt-16 pt-8 border-t border-[#E2DDD1] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#888277]">
          <div>Audited for 2027 Telephony Economics</div>
          <div className="flex items-center gap-4">
            <Link href="/pricing" className="hover:text-[#B88746] transition-colors">
              Pricing Packages &rarr;
            </Link>
            <Link href="/delhi" className="hover:text-[#B88746] transition-colors">
              Delhi NCR &rarr;
            </Link>
            <Link href="/mumbai" className="hover:text-[#B88746] transition-colors">
              Mumbai &rarr;
            </Link>
          </div>
        </div>
      </section>

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
      <FinalDeploymentFooter />
    </div>
  );
}
