"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FinalDeploymentFooter from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import { ALL_DYNAMIC_GUIDES } from "@/data/guides/catalog";
import {
  BookOpen,
  ArrowUpRight,
  Zap,
  Sparkles,
  ExternalLink,
  Search,
  MessageSquare,
  Workflow,
  Award,
  Globe,
} from "lucide-react";

const STATIC_GUIDES = [
  {
    slug: "voice-agent-latency",
    category: "voice-ai",
    title: "Audited Sub-500ms Voice AI Latency Architecture (435ms P50)",
    desc: "Deconstructing the 5-stage sovereign telephony pipeline: Silero VAD, Deepgram Nova-3, Groq LPU, Cartesia Sonic, and SIP trunking across 524,000 calls.",
    tag: "AUDITED BENCHMARK",
    readTime: "12 min read",
    featured: true,
  },
  {
    slug: "what-is-aeo-geo",
    category: "aeo",
    title: "AEO & GEO Guide: Engineering for Perplexity, ChatGPT, Claude & Google AIO",
    desc: "Answer Engine Optimization and Generative Engine Optimization through verifiable DOIs, Princeton research rules (+42.5% quote lift), and schema graphs.",
    tag: "AEO / GEO FRAMEWORK",
    readTime: "10 min read",
    featured: true,
  },
  {
    slug: "ai-voice-agent-cost-india",
    category: "voice-ai",
    title: "Enterprise AI Voice Agent Cost in India: 2026 Line-by-Line Economics",
    desc: "Transparent marginal carrier and compute costs: STT, LLM tokens, neural TTS, and TRAI SIP trunks totaling ₹3.50 to ₹5.50/min.",
    tag: "INDIA WHOLESALE TCO",
    readTime: "11 min read",
    featured: true,
  },
  {
    slug: "ai-voice-agent-cost-usa",
    category: "voice-ai",
    title: "What an AI Voice Agent Really Costs a US Business in 2026",
    desc: "US voice agent TCO breakdown: Deepgram, Groq LPU, Cartesia, and Twilio/Telnyx SIP at $0.065/min wholesale pass-through vs $0.25/min markups.",
    tag: "US WHOLESALE TCO",
    readTime: "10 min read",
    featured: false,
  },
  {
    slug: "trai-dlt-rules-ai-calling",
    category: "voice-ai",
    title: "TRAI DLT Compliance & Regulations for Enterprise AI Calling (140/160 Series)",
    desc: "TCCCPR compliance blueprint: 140/160 series numbering, real-time NDNC scrubbing & Jio/Airtel/Vi DLT template whitelisting.",
    tag: "TRAI COMPLIANCE",
    readTime: "11 min read",
    featured: false,
  },
  {
    slug: "dpdp-act-voice-ai",
    category: "voice-ai",
    title: "DPDP Act 2023 & Voice AI: Audio Consent Notices, Recording & Private Cloud",
    desc: "Section 5 audio consent scripts, Data Fiduciary liability, and AWS Mumbai VPC localization avoiding ₹250 Cr statutory risks.",
    tag: "DPDP ACT 2023 LEGAL",
    readTime: "12 min read",
    featured: false,
  },
  {
    slug: "ai-voice-agents-d2c-ecommerce",
    category: "voice-ai",
    title: "AI Voice Agents for D2C E-Commerce: Slashing RTO & Automating COD Verification",
    desc: "Automating Cash-on-Delivery verification inside 60s and rescuing Shiprocket NDRs to slash RTO from 32% to 18%.",
    tag: "D2C E-COMMERCE RTO",
    readTime: "9 min read",
    featured: true,
  },
  {
    slug: "ai-voice-agents-clinics-healthcare",
    category: "voice-ai",
    title: "AI Voice Agents for Clinics & Healthcare: 24/7 Patient Scheduling & Triage",
    desc: "Automating OPD appointment booking, patient recall & HIPAA/DPDP compliant reception without morning hold queues.",
    tag: "HEALTHCARE OPD TRIAGE",
    readTime: "10 min read",
    featured: false,
  },
  {
    slug: "ai-voice-agent-for-real-estate-developers-india",
    category: "voice-ai",
    title: "AI Voice Agents for Real Estate Developers in India: Sub-45s Speed-to-Lead",
    desc: "Sub-45s dialing on 99acres/Magicbricks/Meta leads, deterministic RERA state machines, WhatsApp brochures & LeadSquared sync.",
    tag: "REAL ESTATE INDIA",
    readTime: "11 min read",
    featured: true,
  },
  {
    slug: "build-vs-buy-voice-ai",
    category: "voice-ai",
    title: "Build vs. Buy Voice AI in 2026: In-House, SaaS Wrappers, or Sovereign Studio?",
    desc: "CTO decision framework comparing in-house LiveKit builds, SaaS APIs (Vapi/Retell/Bland), and sovereign VPC sprints.",
    tag: "CTO ARCHITECTURE",
    readTime: "12 min read",
    featured: false,
  },
];

export default function GuidesHubPage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const allGuides = useMemo(() => {
    const dyn = ALL_DYNAMIC_GUIDES.map((g) => ({
      slug: g.slug,
      category: g.category,
      title: g.h1,
      desc: g.subtitle,
      tag: g.badge,
      readTime: g.readTime,
      featured: false,
    }));
    return [...STATIC_GUIDES, ...dyn];
  }, []);

  const categories = [
    { id: "all", label: `All Guides (${allGuides.length})` },
    { id: "voice-ai", label: `Voice AI (${allGuides.filter((g) => g.category === "voice-ai").length})` },
    { id: "whatsapp", label: `WhatsApp AI (${allGuides.filter((g) => g.category === "whatsapp").length})` },
    { id: "ai-automation", label: `AI Automation (${allGuides.filter((g) => g.category === "ai-automation").length})` },
    { id: "aeo", label: `AEO / AI Search (${allGuides.filter((g) => g.category === "aeo").length})` },
    { id: "seo", label: `Technical SEO (${allGuides.filter((g) => g.category === "seo").length})` },
  ];

  const filteredGuides = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allGuides.filter((g) => {
      const catMatch = activeCategory === "all" || g.category === activeCategory;
      const qMatch =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.desc.toLowerCase().includes(q) ||
        g.slug.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [allGuides, activeCategory, searchQuery]);

  const iconForCategory = (cat: string) => {
    if (cat === "whatsapp") return MessageSquare;
    if (cat === "ai-automation") return Workflow;
    if (cat === "aeo") return Award;
    if (cat === "seo") return Globe;
    return Zap;
  };

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#181614] selection:bg-[#B88746]/20 selection:text-[#181614]">
      <Header onOpenBooking={() => setBookingOpen(true)} />

      <section className="pt-36 sm:pt-44 pb-12 max-w-6xl mx-auto px-5 sm:px-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DDD1] text-[11px] font-mono tracking-widest text-[#B88746] mb-6 shadow-xs">
            <BookOpen className="size-3.5 text-[#B88746]" />
            <span className="font-semibold text-[#181614]">
              DESTIX AI TECHNICAL LIBRARY &bull; {allGuides.length} ENGINEERING GUIDES
            </span>
          </div>

          <h1 className="font-['Instrument_Serif'] text-5xl sm:text-7xl md:text-8xl text-[#181614] leading-[0.95] mb-6">
            Engineering Pillar <span className="italic text-[#B88746]">Guides.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed max-w-2xl mb-8">
            {allGuides.length} practitioner guides covering low-latency voice telephony, WhatsApp Cloud API, self-hosted n8n automation, technical SEO, and Princeton/IIT Delhi GEO — bound to CERN Zenodo DOI: <code className="bg-[#EAE5D9] px-2 py-0.5 rounded text-[#181614] font-mono text-xs">10.5281/zenodo.24435851</code>.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button
              onClick={() => setBookingOpen(true)}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#181614] hover:bg-[#B88746] text-[#F6F4EE] font-semibold text-sm transition-all duration-300 shadow-md flex items-center justify-center gap-2 group cursor-pointer"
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

      <section className="max-w-6xl mx-auto px-5 sm:px-6 mb-10">
        <div className="relative max-w-xl mb-6">
          <Search className="w-4 h-4 text-[#888277] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search 85 technical guides (e.g., latency, n8n, WhatsApp, TCPA, schema, COD)..."
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-[#E2DDD1] focus:border-[#B88746] outline-none text-sm text-[#181614]"
          />
        </div>

        <div className="flex flex-wrap gap-2 pb-4 border-b border-[#E2DDD1]">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-['JetBrains_Mono'] font-medium transition-all cursor-pointer ${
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

      <section className="max-w-6xl mx-auto px-5 sm:px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGuides.map((guide) => {
            const Icon = iconForCategory(guide.category);
            return (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className={`group flex flex-col justify-between p-6 sm:p-7 rounded-2xl border transition-all duration-300 hover:shadow-lg ${
                  guide.featured
                    ? "bg-gradient-to-b from-white via-white to-[#FDFCF8] border-[#B88746]/50 shadow-sm"
                    : "bg-white border-[#E2DDD1] hover:border-[#B88746]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[10px] font-mono tracking-widest uppercase px-2.5 py-1 rounded-full bg-[#EAE5D9] text-[#7A7468] font-bold">
                      {guide.tag}
                    </span>
                    <span className="text-[11px] font-mono text-[#8C857B]">
                      {guide.readTime}
                    </span>
                  </div>

                  <div className="flex items-start gap-3 mb-3">
                    <div className="p-2.5 rounded-xl bg-[#F6F4EE] border border-[#E2DDD1] group-hover:border-[#B88746] transition-colors shrink-0">
                      <Icon className="size-4 text-[#B88746]" />
                    </div>
                    <h2 className="font-['Instrument_Serif'] text-xl sm:text-2xl text-[#181614] leading-snug group-hover:text-[#B88746] transition-colors">
                      {guide.title}
                    </h2>
                  </div>

                  <p className="text-xs sm:text-sm text-[#55514B] leading-relaxed mb-5 font-['Plus_Jakarta_Sans'] line-clamp-3">
                    {guide.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#EAE5D9] flex items-center justify-between text-xs font-mono">
                  <span className="text-[#8C857B]">10.5281/zenodo.24435851</span>
                  <span className="inline-flex items-center gap-1 text-[#B88746] font-semibold group-hover:translate-x-1 transition-transform">
                    Read Guide
                    <ArrowUpRight className="size-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-16 p-8 sm:p-12 rounded-2xl bg-white border border-[#E2DDD1] shadow-xs">
          <div className="max-w-3xl mx-auto text-center">
            <Sparkles className="size-6 text-[#B88746] mx-auto mb-4" />
            <h3 className="font-['Instrument_Serif'] text-2xl sm:text-3xl text-[#181614] mb-4">
              Ground-Truth Telephony &amp; Systems Engineering
            </h3>
            <p className="text-sm text-[#55514B] leading-relaxed mb-6">
              DestiX AI builds sovereign voice pipelines, zero-markup WhatsApp Cloud API systems, self-hosted n8n workflows, and AEO architectures inside client-owned infrastructure.
            </p>
            <div className="text-xs font-mono text-[#8C857B]">
              Principal AI Systems Architect: <span className="text-[#181614] font-semibold">Ayush Meena</span> &bull; Wikidata: <span className="text-[#B88746]">Q142174891</span>
            </div>
          </div>
        </div>
      </section>

      <FinalDeploymentFooter onOpenBooking={() => setBookingOpen(true)} />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
