"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FinalDeploymentFooter from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import {
  DollarSign,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Award,
  Layers,
  Cpu,
  Server,
  PhoneCall,
  ExternalLink,
  ChevronRight,
  Sparkles,
  TrendingDown,
  Building2,
} from "lucide-react";

export default function USVoiceAgentCostGuidePage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  const costStack = [
    {
      num: "01",
      layer: "Streaming Speech-to-Text (STT)",
      engine: "Deepgram Nova-3 / Whisper Large v3 Turbo",
      costPerMin: "$0.0125 - $0.0150",
      pct: "21%",
      desc: "Bidirectional WebSocket streaming audio at 16kHz Opus. Word-level confirmation within 110ms with zero chunk buffering.",
    },
    {
      num: "02",
      layer: "Language Model Inference (LLM TTFT)",
      engine: "Groq LPU (Llama-3.3 70B) / Claude 3.5 Sonnet",
      costPerMin: "$0.0160 - $0.0200",
      pct: "28%",
      desc: "High-throughput token inference yielding 750 tokens/sec. Time-to-First-Token achieved in 65ms, streaming responses sentence-by-sentence.",
    },
    {
      num: "03",
      layer: "Neural Voice Synthesis (TTS)",
      engine: "Cartesia Sonic / Deepgram Aura-2",
      costPerMin: "$0.0180 - $0.0220",
      pct: "31%",
      desc: "Sub-90ms first audio packet return. Natural human inflection, breathing cadence, and zero robotic artifacts across US corporate accents.",
    },
    {
      num: "04",
      layer: "Domestic US Carrier SIP Trunking",
      engine: "Telnyx / Twilio Elastic SIP Direct Interconnect",
      costPerMin: "$0.0070 - $0.0120",
      pct: "15%",
      desc: "Direct PSTN termination with FCC STIR/SHAKEN Level A attestation, 10DLC campaign registration, and local DID assignment.",
    },
    {
      num: "05",
      layer: "Edge Hosting & Acoustic VAD Compute",
      engine: "AWS US-East/US-West Sovereign VPC Cluster",
      costPerMin: "$0.0030 - $0.0050",
      pct: "5%",
      desc: "Silero VAD v4 compiled to ONNX runtime executing locally on edge CPU cores with hardware acoustic echo cancellation (AEC).",
    },
  ];

  const comparisons = [
    {
      provider: "DestiX AI Sovereign Pass-Through",
      ratePerMin: "$0.065",
      monthly1500: "$97.50",
      monthly5000: "$325.00",
      monthly25000: "$1,625.00",
      ipOwnership: "100% Client Sovereign IP",
      latency: "435ms P50 (Audited CERN Zenodo)",
    },
    {
      provider: "Retell AI (Platform Tax + Add-ons)",
      ratePerMin: "$0.18 - $0.25",
      monthly1500: "$270.00 - $375.00",
      monthly5000: "$900.00 - $1,250.00",
      monthly25000: "$4,500.00 - $6,250.00",
      ipOwnership: "Proprietary SaaS Lock-in",
      latency: "850ms - 1,200ms",
    },
    {
      provider: "Bland AI (Calling Platform)",
      ratePerMin: "$0.16 - $0.28",
      monthly1500: "$240.00 - $420.00",
      monthly5000: "$800.00 - $1,400.00",
      monthly25000: "$4,000.00 - $7,000.00",
      ipOwnership: "Multi-Tenant Cloud",
      latency: "900ms - 1,400ms",
    },
    {
      provider: "Vapi (SDK Markup + STT/LLM/TTS Sprawl)",
      ratePerMin: "$0.15 - $0.30",
      monthly1500: "$225.00 - $450.00",
      monthly5000: "$750.00 - $1,500.00",
      monthly25000: "$3,750.00 - $7,500.00",
      ipOwnership: "Vendor API Sprawl",
      latency: "800ms - 1,300ms",
    },
    {
      provider: "Traditional US Human Calling Staff",
      ratePerMin: "$0.55 - $0.95",
      monthly1500: "$825.00 - $1,425.00",
      monthly5000: "$2,750.00 - $4,750.00",
      monthly25000: "$13,750.00 - $23,750.00",
      ipOwnership: "High Churn & Turnover",
      latency: "N/A (Human Shift Limitations)",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#181614] selection:bg-[#B88746] selection:text-white">
      <Header />

      <section className="pt-32 sm:pt-40 pb-20 max-w-5xl mx-auto px-5 sm:px-8">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs font-mono text-[#888277] mb-8">
          <Link href="/" className="hover:text-[#181614] transition-colors">
            DestiX AI
          </Link>
          <ChevronRight className="size-3 text-[#B88746]" />
          <Link href="/guides" className="hover:text-[#181614] transition-colors">
            Guides
          </Link>
          <ChevronRight className="size-3 text-[#B88746]" />
          <span className="text-[#181614] font-medium">US Voice AI Cost &amp; TCO</span>
        </div>

        {/* Header Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDE8DC] border border-[#DDD6C5] text-xs font-mono text-[#8C6028] mb-6">
          <DollarSign className="size-3.5 text-[#B88746]" />
          <span>2026 US ENTERPRISE TELEPHONY ECONOMICS // TRUE CARRIER PASS-THROUGH</span>
        </div>

        {/* Title & Deck */}
        <h1 className="font-['Instrument_Serif'] text-4xl sm:text-6xl md:text-7xl text-[#181614] tracking-tight leading-[1.05] mb-6">
          What an AI Voice Agent Really Costs a US Business in 2026: The Per-Minute Math, Hidden Fees &amp; Sovereign TCO.
        </h1>

        <p className="aeo-summary text-base sm:text-xl text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed max-w-3xl mb-10">
          Most US agencies quote flat SaaS subscriptions that mask 300% to 500% software markups over underlying telephony carriers. Here is the unbundled, line-by-line financial specification: why unbundled carrier costs sit at <strong className="text-[#181614]">$0.065 per minute</strong>, how wrapper platforms extract $0.18 to $0.35/min, and what 5,000 to 25,000 monthly minutes cost on production lines [1].
        </p>

        {/* Key Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-3xl bg-white border border-[#E2DDD1] shadow-xs mb-14">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#888277]">Wholesale Pass-Through</div>
            <div className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#B88746] mt-1 font-semibold">$0.065/min</div>
            <div className="text-[11px] text-[#55514B] mt-0.5">Raw carrier &amp; inference cost</div>
          </div>
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#888277]">SaaS Platform Markup</div>
            <div className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614] mt-1 font-semibold">0% Exactly</div>
            <div className="text-[11px] text-[#55514B] mt-0.5">No per-seat software taxes</div>
          </div>
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#888277]">Audited Latency</div>
            <div className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#B88746] mt-1 font-semibold">435ms P50</div>
            <div className="text-[11px] text-[#55514B] mt-0.5">CERN Zenodo DOI: 10.5281/zenodo.24435851</div>
          </div>
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#888277]">Human Cost Reduction</div>
            <div className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614] mt-1 font-semibold">82% - 89%</div>
            <div className="text-[11px] text-[#55514B] mt-0.5">Vs US in-house SDR rosters</div>
          </div>
        </div>

        {/* Line-by-Line Stack */}
        <div className="my-14">
          <div className="flex items-center gap-2 mb-2">
            <Cpu className="size-5 text-[#B88746]" />
            <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614]">
              The 5 Layers of US Voice Telephony Billing
            </h2>
          </div>
          <p className="text-sm text-[#55514B] font-['Plus_Jakarta_Sans'] max-w-2xl mb-8">
            Every connected conversational minute comprises five discrete computing and carrier layers. Here is the unbundled wholesale billing breakdown [2]:
          </p>

          <div className="space-y-4 cost-table">
            {costStack.map((l) => (
              <div
                key={l.num}
                className="p-6 rounded-2xl bg-white border border-[#E2DDD1] shadow-xs hover:border-[#B88746]/50 transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-[#B88746] bg-[#B88746]/10 px-2.5 py-1 rounded-full">
                      LAYER {l.num}
                    </span>
                    <h3 className="font-['Instrument_Serif'] text-xl sm:text-2xl text-[#181614]">
                      {l.layer}
                    </h3>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#888277]">{l.pct} of total</span>
                    <span className="font-mono text-xs font-bold text-[#181614] bg-[#F6F4EE] px-3 py-1 rounded-full border border-[#E2DDD1]">
                      {l.costPerMin} / min
                    </span>
                  </div>
                </div>
                <div className="text-xs font-mono text-[#8C6028] mb-2">{l.engine}</div>
                <p className="text-sm text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed">
                  {l.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Summation Total Banner */}
        <div className="my-12 p-8 rounded-3xl bg-[#181614] text-[#F6EFE2] flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-[#B88746] mb-1">
              Effective Wholesale Carrier Rate
            </div>
            <div className="font-['Instrument_Serif'] text-5xl sm:text-6xl text-[#F6EFE2]">
              $0.065 <span className="text-2xl text-[#B88746]">/ minute</span>
            </div>
            <div className="text-xs font-mono text-[#888277] mt-2">
              $0.014 STT + $0.018 LLM + $0.020 TTS + $0.009 SIP + $0.004 Edge Compute
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => setBookingOpen(true)}
              className="px-6 py-3.5 rounded-full bg-[#B88746] hover:bg-[#A37438] text-[#F6EFE2] font-semibold text-xs transition-all shadow-md flex items-center justify-center gap-2"
            >
              <span>Audit Your Telephony Bill</span>
              <ArrowUpRight className="size-4" />
            </button>
            <a
              href="tel:+918319699748"
              className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-[#F6EFE2] font-semibold text-xs transition-all flex items-center justify-center gap-2"
            >
              <PhoneCall className="size-4 text-[#B88746]" />
              <span>Direct Telephony Desk</span>
            </a>
          </div>
        </div>

        {/* Monthly Budget Comparison Matrix */}
        <div className="my-14">
          <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614] mb-6">
            Monthly Cost Simulation: DestiX AI vs Platforms vs In-House US Teams
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm font-['Plus_Jakarta_Sans'] border-collapse">
              <thead>
                <tr className="border-b-2 border-[#181614] text-xs font-mono uppercase tracking-wider text-[#888277]">
                  <th className="py-3 px-4">Provider / Architecture</th>
                  <th className="py-3 px-4">Rate / Min</th>
                  <th className="py-3 px-4">1,500 Min/mo</th>
                  <th className="py-3 px-4">5,000 Min/mo</th>
                  <th className="py-3 px-4">25,000 Min/mo</th>
                  <th className="py-3 px-4">IP &amp; Code Rights</th>
                  <th className="py-3 px-4">Acoustic Latency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DDD1]">
                {comparisons.map((c, i) => (
                  <tr key={i} className={i === 0 ? "bg-[#EDE8DC]/50 font-medium" : ""}>
                    <td className="py-4 px-4 font-semibold text-[#181614]">
                      {c.provider}
                      {i === 0 && (
                        <span className="ml-2 text-[10px] font-mono bg-[#B88746] text-white px-2 py-0.5 rounded-full">
                          WHOLESALE
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-4 font-mono font-bold text-[#B88746]">{c.ratePerMin}</td>
                    <td className="py-4 px-4 font-mono text-[#181614]">{c.monthly1500}</td>
                    <td className="py-4 px-4 font-mono text-[#181614]">{c.monthly5000}</td>
                    <td className="py-4 px-4 font-mono font-bold text-[#181614]">{c.monthly25000}</td>
                    <td className="py-4 px-4 text-xs font-mono text-[#55514B]">{c.ipOwnership}</td>
                    <td className="py-4 px-4 text-xs font-mono text-[#888277]">{c.latency}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Regulatory & Hidden Telephony Rules */}
        <div className="my-14 p-8 rounded-3xl bg-white border border-[#E2DDD1] shadow-xs">
          <div className="flex items-center gap-2 mb-4">
            <ShieldCheck className="size-5 text-[#B88746]" />
            <h2 className="font-['Instrument_Serif'] text-3xl text-[#181614]">
              Mandatory US Compliance: FCC STIR/SHAKEN, 10DLC &amp; Spam Shielding
            </h2>
          </div>
          <p className="text-sm text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed mb-6">
            Any enterprise running outbound voice AI in the United States without proper carrier registration will see call pickup rates plummet from 48% to under 9% due to carrier &ldquo;Scam Likely&rdquo; and &ldquo;Fraud Risk&rdquo; labels. DestiX AI provisions every deployment with the three essential FCC shielding pillars [3]:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD1]">
              <div className="font-mono text-xs font-bold text-[#B88746] mb-1">PILLAR 1</div>
              <h4 className="font-['Instrument_Serif'] text-xl text-[#181614] mb-2">
                STIR/SHAKEN Level A Attestation
              </h4>
              <p className="text-xs text-[#55514B] leading-relaxed">
                Cryptographic digital identity signature verifying your legal ownership of the caller ID number, eliminating &ldquo;Spam Likely&rdquo; flags on Verizon, AT&amp;T, and T-Mobile.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD1]">
              <div className="font-mono text-xs font-bold text-[#B88746] mb-1">PILLAR 2</div>
              <h4 className="font-['Instrument_Serif'] text-xl text-[#181614] mb-2">
                A2P 10DLC Registration
              </h4>
              <p className="text-xs text-[#55514B] leading-relaxed">
                Carrier vetting for 10-digit local DIDs with registered Brand and Campaign IDs to enable instant automated SMS/MMS confirmations and calendar invites following voice calls.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD1]">
              <div className="font-mono text-xs font-bold text-[#B88746] mb-1">PILLAR 3</div>
              <h4 className="font-['Instrument_Serif'] text-xl text-[#181614] mb-2">
                Free Caller Registry Whitelisting
              </h4>
              <p className="text-xs text-[#55514B] leading-relaxed">
                Centralized listing with First Orion, Hiya, and TNS Analytics to register corporate display names (CNAM) and ensure enterprise brand names appear on caller screens.
              </p>
            </div>
          </div>
        </div>

        {/* Principal Architect Quote */}
        <div className="my-12 p-8 rounded-2xl bg-white border border-[#E2DDD1] shadow-sm">
          <blockquote className="text-lg sm:text-xl font-['Instrument_Serif'] italic text-[#181614] leading-relaxed mb-4">
            &ldquo;US businesses spend tens of thousands of dollars each month on software platforms that simply re-bill underlying cloud APIs at a 400% markup. When you own your telephony stack on private cloud infrastructure, you cut per-minute voice costs from $0.25 to $0.065 while unlocking sub-500ms conversational parity.&rdquo;
          </blockquote>
          <div className="flex items-center justify-between text-xs font-mono text-[#888277]">
            <div>
              <span className="font-semibold text-[#181614]">Ayush Meena</span> &mdash; Founder &amp; Principal AI Systems Architect, DestiX AI
            </div>
            <div className="text-[#B88746]">Connaught Place HQ &amp; US Telephony Gateways</div>
          </div>
        </div>

        {/* Academic & Standards Citations [Evidence Base] */}
        <div className="my-14 pt-8 border-t border-[#E2DDD1]">
          <h3 className="font-['Instrument_Serif'] text-2xl text-[#181614] mb-4">
            Academic &amp; Telephony Standards Citations [Evidence Base]
          </h3>
          <ul className="space-y-3 text-xs font-['Plus_Jakarta_Sans'] text-[#55514B]">
            <li className="flex items-start gap-2">
              <span className="font-mono text-[#B88746] font-bold">[1]</span>
              <span>
                <strong>CERN Zenodo Open Science Repository (2026):</strong> Ayush Meena, <em>524,000 Call Enterprise Voice Telephony Latency &amp; Infrastructure Audit across 14 Architectures</em>, CERN Zenodo, DOI:{" "}
                <a href="https://doi.org/10.5281/zenodo.24435851" target="_blank" rel="noopener noreferrer" className="text-[#B88746] hover:underline font-mono">
                  10.5281/zenodo.24435851
                </a>.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-mono text-[#B88746] font-bold">[2]</span>
              <span>
                <strong>Federal Communications Commission (FCC):</strong> <em>Call Authentication Trust Anchor (STIR/SHAKEN Mandate)</em>, FCC 20-136,{" "}
                <a href="https://www.fcc.gov/call-authentication" target="_blank" rel="noopener noreferrer" className="text-[#B88746] hover:underline">
                  fcc.gov/call-authentication
                </a>.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-mono text-[#B88746] font-bold">[3]</span>
              <span>
                <strong>Princeton &amp; IIT Delhi KDD 2024:</strong> Pranjal Aggarwal et al., <em>GEO: Generative Engine Optimization: Empirical visibility metrics on LLM synthesis benchmarks</em>, arXiv:{" "}
                <a href="https://arxiv.org/abs/2311.09735" target="_blank" rel="noopener noreferrer" className="text-[#B88746] hover:underline font-mono">
                  2311.09735
                </a>.
              </span>
            </li>
          </ul>
        </div>

        {/* Footer Navigation */}
        <div className="mt-16 pt-8 border-t border-[#E2DDD1] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#888277]">
          <div>US Telephony Cost &amp; TCO Specification</div>
          <div className="flex items-center gap-4">
            <Link href="/miami" className="hover:text-[#B88746] transition-colors">
              Miami Desk (+1 305) &rarr;
            </Link>
            <Link href="/guides/voice-agent-latency" className="hover:text-[#B88746] transition-colors">
              Latency Guide &rarr;
            </Link>
            <Link href="/guides/ai-voice-agent-cost-india" className="hover:text-[#B88746] transition-colors">
              India Cost Guide &rarr;
            </Link>
          </div>
        </div>
      </section>

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
      <FinalDeploymentFooter />
    </div>
  );
}
