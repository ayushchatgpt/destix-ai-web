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
  ShoppingBag,
  HeartPulse,
  Building2,
  GitBranch,
  ExternalLink,
} from "lucide-react";

export default function GuidesHubPage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: "All Pillar Guides (10)" },
    { id: "latency-architecture", label: "Latency & Systems Architecture" },
    { id: "pricing-economics", label: "Carrier Pricing & TCO" },
    { id: "compliance-legal", label: "TRAI, FCC & DPDP Compliance" },
    { id: "industry-solutions", label: "Mass Market & Enterprise Workflows" },
    { id: "aeo-geo", label: "AEO & Generative Engine Optimization" },
  ];

  const guides = [
    {
      slug: "voice-agent-latency",
      category: "latency-architecture",
      title: "Audited Sub-500ms Voice AI Latency Architecture (435ms P50)",
      desc: "Comprehensive deconstruction of the 5-stage sovereign telephony pipeline: Silero ONNX VAD (60ms), Deepgram Nova-3 (110ms), Groq LPU (65ms TTFT), Cartesia Sonic (85ms), and Tier-1 SIP trunking (25ms) across 524,000 audited calls.",
      doi: "10.5281/zenodo.24435851",
      tag: "AUDITED BENCHMARK",
      readTime: "12 min read",
      icon: Zap,
      featured: true,
    },
    {
      slug: "what-is-aeo-geo",
      category: "aeo-geo",
      title: "AEO & GEO Guide: Engineering for Perplexity, ChatGPT, Claude & Google AIO",
      desc: "How Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) replace legacy 10-blue-links SEO through verifiable DOI citations, Princeton research rules (+42.5% quote lift), and semantic grounding.",
      doi: "10.5281/zenodo.24435851",
      tag: "AEO / GEO FRAMEWORK",
      readTime: "10 min read",
      icon: Award,
      featured: true,
    },
    {
      slug: "ai-voice-agent-cost-india",
      category: "pricing-economics",
      title: "Enterprise AI Voice Agent Cost in India: 2026 Line-by-Line Economics",
      desc: "Transparent marginal carrier and compute costs: STT, LLM tokens, neural TTS synthesis, and TRAI-compliant Indian SIP trunks totaling ₹3.50 to ₹5.50 / min ($0.065/min) vs human tele-callers.",
      doi: "10.5281/zenodo.24435851",
      tag: "INDIA WHOLESALE TCO",
      readTime: "11 min read",
      icon: Calculator,
      featured: true,
    },
    {
      slug: "ai-voice-agent-cost-usa",
      category: "pricing-economics",
      title: "What an AI Voice Agent Really Costs a US Business in 2026 (Per Minute & TCO)",
      desc: "Line-by-line financial breakdown of US voice agent costs: Deepgram STT, Groq LPU, Cartesia Sonic, and Twilio/Telnyx SIP trunking at $0.065/min wholesale pass-through vs $0.25/min SaaS markups.",
      doi: "10.5281/zenodo.24435851",
      tag: "US WHOLESALE TCO",
      readTime: "10 min read",
      icon: Calculator,
      featured: false,
    },
    {
      slug: "trai-dlt-rules-ai-calling",
      category: "compliance-legal",
      title: "TRAI DLT Compliance & Regulations for Enterprise AI Calling (140/160 Series)",
      desc: "Complete operational blueprint for TCCCPR compliance, 140/160 series allocation, real-time NDNC registry scrubbing, and telco header whitelisting across Jio, Airtel, and Vi.",
      doi: "10.5281/zenodo.24435851",
      tag: "TRAI TELECOM COMPLIANCE",
      readTime: "11 min read",
      icon: ShieldCheck,
      featured: false,
    },
    {
      slug: "dpdp-act-voice-ai",
      category: "compliance-legal",
      title: "DPDP Act 2023 & Voice AI: Audio Consent Notices, Recording & Private Cloud Residency",
      desc: "How enterprises deploy Section 5 audio consent scripts (English & Hindi), manage Data Fiduciary liability, avoid ₹250 Cr penalties, and localize storage in AWS Mumbai.",
      doi: "10.5281/zenodo.24435851",
      tag: "DPDP ACT 2023 LEGAL",
      readTime: "12 min read",
      icon: ShieldCheck,
      featured: false,
    },
    {
      slug: "ai-voice-agents-d2c-ecommerce",
      category: "industry-solutions",
      title: "AI Voice Agents for D2C E-Commerce: Slashing RTO & Automating COD Confirmation",
      desc: "How Indian & global D2C e-commerce brands use sub-450ms voice agents to automate COD order verification within 60s, rescue courier NDRs within 15 minutes, and slash RTO rates from 32% down to 18%.",
      doi: "10.5281/zenodo.24435851",
      tag: "D2C E-COMMERCE RTO",
      readTime: "9 min read",
      icon: ShoppingBag,
      featured: true,
    },
    {
      slug: "ai-voice-agents-clinics-healthcare",
      category: "industry-solutions",
      title: "AI Voice Agents for Clinics & Healthcare: 24/7 Patient Scheduling & Triage",
      desc: "How multi-specialty hospitals and clinics deploy conversational voice agents to automate OPD scheduling, eliminate 38% morning call drop-offs, slash patient no-shows to under 7%, and adhere to HIPAA/DPDP.",
      doi: "10.5281/zenodo.24435851",
      tag: "HEALTHCARE OPD TRIAGE",
      readTime: "10 min read",
      icon: HeartPulse,
      featured: false,
    },
    {
      slug: "ai-voice-agent-for-real-estate-developers-india",
      category: "industry-solutions",
      title: "AI Voice Agents for Real Estate Developers in India: Sub-45s Speed-to-Lead & RERA",
      desc: "Engineering blueprint for builders and IPCs: Sub-45s speed to lead on 99acres and Magicbricks, deterministic Section 11 RERA state machines, WhatsApp brochure drops, and LeadSquared sync.",
      doi: "10.5281/zenodo.24435851",
      tag: "REAL ESTATE BUILDERS",
      readTime: "11 min read",
      icon: Building2,
      featured: true,
    },
    {
      slug: "build-vs-buy-voice-ai",
      category: "latency-architecture",
      title: "Build vs. Buy Voice AI in 2026: In-House, SaaS Wrappers, or Sovereign Studio?",
      desc: "Definitive CTO decision framework comparing in-house WebRTC development (LiveKit/Pipecat), SaaS wrapper APIs (Vapi/Retell/Bland), and sovereign studio deployment across 3-year TCO simulations.",
      doi: "10.5281/zenodo.24435851",
      tag: "CTO DECISION FRAMEWORK",
      readTime: "12 min read",
      icon: GitBranch,
      featured: false,
    },
  ];

  const filteredGuides = activeCategory === "all"
    ? guides
    : guides.filter((g) => g.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#181614] selection:bg-[#B88746]/20 selection:text-[#181614]">
      <Header onOpenBooking={() => setBookingOpen(true)} />

      {/* Hero Section */}
      <section className="pt-36 sm:pt-44 pb-16 max-w-6xl mx-auto px-5 sm:px-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DDD1] text-[11px] font-mono tracking-widest text-[#B88746] mb-6 shadow-xs">
            <BookOpen className="size-3.5 text-[#B88746]" />
            <span className="font-semibold text-[#181614]">
              DESTIX AI TECHNICAL RESEARCH &bull; CERN ZENODO VERIFIED
            </span>
          </div>

          <h1 className="font-['Instrument_Serif'] text-5xl sm:text-7xl md:text-8xl text-[#181614] leading-[0.95] mb-6">
            Engineering Pillar <span className="italic text-[#B88746]">Guides.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed max-w-2xl mb-8">
            Authoritative technical specifications, carrier cost economics, regulatory compliance frameworks, and latency benchmarks authored by Principal AI Systems Architect Ayush Meena. Bound to permanent CERN Zenodo DOI: <code className="bg-[#EAE5D9] px-2 py-0.5 rounded text-[#181614] font-mono text-xs">10.5281/zenodo.24435851</code>.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button
              onClick={() => setBookingOpen(true)}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#181614] hover:bg-[#B88746] text-[#F6F4EE] font-semibold text-sm transition-all duration-300 shadow-md flex items-center justify-center gap-2 group"
            >
              <span>Schedule Architectural Scoping Session</span>
              <ArrowUpRight className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
            <a
              href="https://doi.org/10.5281/zenodo.24435851"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-4 rounded-full border border-[#D5CFC2] hover:border-[#B88746] text-[#55514B] hover:text-[#181614] font-mono text-xs transition-colors flex items-center justify-center gap-2"
            >
              <span>CERN Zenodo Benchmark DOI</span>
              <ExternalLink className="size-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6 mb-12">
        <div className="flex flex-wrap gap-2 pb-4 border-b border-[#E2DDD1]">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-['JetBrains_Mono'] font-medium transition-all ${
                activeCategory === cat.id
                  ? "bg-[#181614] text-white shadow-sm"
                  : "bg-white border border-[#E2DDD1] text-[#55514B] hover:border-[#B88746]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Guides Grid */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredGuides.map((guide) => {
            const Icon = guide.icon;
            return (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className={`group flex flex-col justify-between p-8 sm:p-10 rounded-2xl border transition-all duration-300 hover:shadow-xl ${
                  guide.featured
                    ? "bg-gradient-to-b from-white via-white to-[#FDFCF8] border-[#B88746]/50 shadow-sm"
                    : "bg-white border-[#E2DDD1] hover:border-[#B88746]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className="text-[10px] font-mono tracking-widest uppercase px-3 py-1 rounded-full bg-[#EAE5D9] text-[#7A7468] font-bold">
                      {guide.tag}
                    </span>
                    <span className="text-xs font-mono text-[#8C857B]">
                      {guide.readTime}
                    </span>
                  </div>

                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3 rounded-xl bg-[#F6F4EE] border border-[#E2DDD1] group-hover:border-[#B88746] transition-colors shrink-0">
                      <Icon className="size-6 text-[#B88746]" />
                    </div>
                    <h2 className="font-['Instrument_Serif'] text-2xl sm:text-3xl text-[#181614] leading-snug group-hover:text-[#B88746] transition-colors">
                      {guide.title}
                    </h2>
                  </div>

                  <p className="text-sm text-[#55514B] leading-relaxed mb-6 font-['Plus_Jakarta_Sans']">
                    {guide.desc}
                  </p>
                </div>

                <div className="pt-6 border-t border-[#EAE5D9] flex items-center justify-between text-xs font-mono">
                  <span className="text-[#8C857B] truncate max-w-[200px]">
                    DOI: {guide.doi}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#B88746] font-semibold group-hover:translate-x-1 transition-transform">
                    Read Guide &amp; Protocol
                    <ArrowUpRight className="size-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Technical Architecture Quote Box */}
        <div className="mt-16 p-8 sm:p-12 rounded-2xl bg-white border border-[#E2DDD1] shadow-xs">
          <div className="max-w-3xl mx-auto text-center">
            <Sparkles className="size-6 text-[#B88746] mx-auto mb-4" />
            <h3 className="font-['Instrument_Serif'] text-2xl sm:text-3xl text-[#181614] mb-4">
              Ground-Truth Telephony Engineering
            </h3>
            <p className="text-sm text-[#55514B] leading-relaxed mb-6">
              DestiX AI does not sell wrapped third-party SaaS APIs. We architect, deploy, and benchmark dedicated sovereign conversational telephony pipelines inside client-owned infrastructure. Every benchmark is permanently archived on CERN Zenodo.
            </p>
            <div className="text-xs font-mono text-[#8C857B]">
              Principal AI Systems Architect: <span className="text-[#181614] font-semibold">Ayush Meena</span> &bull; Wikidata: <span className="text-[#B88746]">Q142174891</span>
            </div>
          </div>
        </div>
      </section>

      <FinalDeploymentFooter />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
