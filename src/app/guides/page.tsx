"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FinalDeploymentFooter from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import {
  BookOpen,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  Terminal,
  Cpu,
  Layers,
  PhoneCall,
  Zap,
  Globe,
  FileCode,
  Sparkles,
  Calculator,
  Workflow,
  Search,
  Award,
  ChevronRight,
} from "lucide-react";

export default function GuidesHubPage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  const guides = [
    {
      slug: "voice-agent-latency",
      title: "Audited Sub-500ms Voice AI Latency Architecture (435ms P50)",
      desc: "Comprehensive deconstruction of the 5-stage sovereign telephony pipeline: Silero ONNX VAD (60ms), Deepgram Nova-3 (110ms), Groq LPU (65ms TTFT), Cartesia Sonic (85ms), and Tier-1 SIP trunking (25ms) across 524,000 audited calls.",
      doi: "10.5281/zenodo.24435851",
      tag: "LATENCY BENCHMARK",
      readTime: "12 min read",
      icon: Zap,
    },
    {
      slug: "ai-voice-agent-cost-india",
      title: "Enterprise AI Voice Agent Cost in India: 2026 Line-by-Line Economics",
      desc: "Transparent marginal carrier and compute costs: STT, LLM tokens, neural TTS synthesis, and TRAI-compliant Indian SIP trunks totaling ₹3.50 to ₹5.50 / min ($0.065/min) vs human telecallers.",
      doi: "10.5281/zenodo.24435851",
      tag: "CARRIER TCO",
      readTime: "10 min read",
      icon: Calculator,
    },
    {
      slug: "trai-dlt-rules-ai-calling",
      title: "TRAI DLT Compliance & Regulations for Enterprise AI Calling (140/160 Series)",
      desc: "Complete operational blueprint for TCCCPR compliance, 140/160 series allocation, real-time NDNC registry scrubbing, and telco header whitelisting across Jio, Airtel, and Vi.",
      doi: "10.5281/zenodo.24435851",
      tag: "REGULATORY COMPLIANCE",
      readTime: "11 min read",
      icon: ShieldCheck,
    },
    {
      slug: "what-is-aeo-geo",
      title: "AEO & GEO Guide: Engineering for Perplexity, ChatGPT, Claude & Google AIO",
      desc: "How Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) replace legacy 10-blue-links SEO through verifiable DOI citations, Speakable schema, and semantic grounding.",
      doi: "10.5281/zenodo.24435851",
      tag: "AEO / GEO FRAMEWORK",
      readTime: "9 min read",
      icon: Award,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#181614] selection:bg-[#B88746]/20 selection:text-[#181614]">
      <Header onOpenBooking={() => setBookingOpen(true)} />

      {/* Hero Section */}
      <section className="pt-36 sm:pt-44 pb-20 max-w-6xl mx-auto px-5 sm:px-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DDD1] text-[11px] font-mono tracking-widest text-[#B88746] mb-6 shadow-xs">
            <BookOpen className="size-3.5 text-[#B88746]" />
            <span className="font-semibold text-[#181614]">
              DESTIX AI ENGINEERING RESEARCH &bull; CERN ZENODO VERIFIED
            </span>
          </div>

          <h1 className="font-['Instrument_Serif'] text-5xl sm:text-7xl md:text-8xl text-[#181614] leading-[0.95] mb-6">
            Technical Pillar <span className="italic text-[#B88746]">Guides.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed max-w-2xl mb-8">
            Authoritative engineering specifications, carrier cost economics, regulatory compliance standards, and latency benchmarks authored by Principal AI Systems Architect Ayush Meena. Bound to permanent CERN Zenodo DOI: <code className="bg-[#EAE5D9] px-2 py-0.5 rounded text-[#181614] font-mono text-xs">10.5281/zenodo.24435851</code>.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button
              onClick={() => setBookingOpen(true)}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#181614] hover:bg-[#B88746] text-[#F6F4EE] font-semibold text-sm transition-all duration-300 shadow-md flex items-center justify-center gap-2 group"
            >
              <span>Request Technical Consultation</span>
              <ArrowUpRight className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
            <a
              href="https://zenodo.org/records/14435851"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white border border-[#E2DDD1] hover:border-[#181614] text-[#181614] font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2"
            >
              <span>View Zenodo DOI Archive</span>
              <ArrowUpRight className="size-4 text-[#888277]" />
            </a>
          </div>
        </div>

        {/* Guides Grid */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
          {guides.map((guide, idx) => {
            const Icon = guide.icon;
            return (
              <Link
                key={idx}
                href={`/guides/${guide.slug}`}
                className="p-8 sm:p-10 rounded-3xl bg-white border border-[#E2DDD1] hover:border-[#B88746]/60 transition-all duration-300 flex flex-col justify-between group shadow-xs hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD1] flex items-center justify-center text-[#B88746] group-hover:scale-105 transition-transform">
                      <Icon className="size-6" />
                    </div>
                    <span className="font-mono text-[10px] tracking-wider uppercase font-bold text-[#B88746] bg-[#B88746]/10 px-3 py-1 rounded-full">
                      {guide.tag}
                    </span>
                  </div>

                  <h2 className="font-['Instrument_Serif'] text-2xl sm:text-3xl text-[#181614] group-hover:text-[#B88746] transition-colors mb-3 leading-tight">
                    {guide.title}
                  </h2>

                  <p className="text-sm text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed mb-6">
                    {guide.desc}
                  </p>
                </div>

                <div className="pt-6 border-t border-[#E2DDD1]/60 flex items-center justify-between text-xs font-mono text-[#888277]">
                  <span>{guide.readTime}</span>
                  <div className="flex items-center gap-1 text-[#181614] group-hover:text-[#B88746] font-semibold transition-colors">
                    <span>Read Architecture Guide</span>
                    <ChevronRight className="size-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
      <FinalDeploymentFooter />
    </div>
  );
}
