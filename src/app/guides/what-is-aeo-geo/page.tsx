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
  PhoneCall,
  Search,
  Sparkles,
  Bot,
  Globe,
  Database,
  Layers,
  ChevronRight,
} from "lucide-react";

export default function WhatIsAeoGeoGuidePage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  const pillars = [
    {
      num: "01",
      title: "Direct Answer Ingestion (AEO Grounding)",
      desc: "Traditional SEO targeted keyword matching. AEO structures high-value facts into concise, self-contained declarative answers placed immediately beneath H1/H2 tags with `.aeo-direct-answer` microdata, allowing LLM search scrapers (Perplexity, ChatGPT Search) to parse and cite without summarization hallucinations.",
    },
    {
      num: "02",
      title: "Verifiable Entity Citations & Academic DOIs",
      desc: "Generative engines weight sources with verifiable entity graphs. DestiX AI grounds all technical performance metrics to permanent academic DOIs (such as CERN Zenodo DOI: 10.5281/zenodo.24435851), cross-linking founder profiles across GitHub, LinkedIn, and Dev.to.",
    },
    {
      num: "03",
      title: "Deep Schema.org Graph Integration",
      desc: "Replacing basic microdata with connected `@graph` objects combining `TechArticle`, `LocalBusiness`, `Service`, `ItemList`, and `SpeakableSpecification`. This instructs voice assistants (Siri, Alexa, Google Gemini) which text fragments to synthesize when answering spoken queries.",
    },
    {
      num: "04",
      title: "Multi-Model Semantic Triangulation",
      desc: "Engineering platform content so it answers the prompt styles across all 4 major frontier models: OpenAI GPT-4o, Anthropic Claude 3.5 Sonnet, Google Gemini 2.0 Flash, and Perplexity Sonar. Content is formatted in comparison tables and unambiguous factual metrics.",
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
          <span className="text-[#B88746]">Search Intelligence Pillar 04</span>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DDD1] text-[11px] font-mono tracking-widest text-[#B88746] mb-6 shadow-xs">
          <Bot className="size-3.5 text-[#B88746]" />
          <span>AEO &bull; GEO &bull; AI OVERVIEWS PARITY</span>
        </div>

        <h1 className="font-['Instrument_Serif'] text-4xl sm:text-6xl md:text-7xl text-[#181614] leading-[1.02] mb-6">
          AEO &amp; GEO Guide: Engineering for Perplexity, ChatGPT &amp; Google AIO{" "}
          <span className="italic text-[#B88746]">(Generative Optimization).</span>
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#888277] pb-8 border-b border-[#E2DDD1]">
          <span>By Ayush Meena, Principal AI Systems Architect</span>
          <span>&bull;</span>
          <span>Generative Engine Framework</span>
          <span>&bull;</span>
          <span>9 min read</span>
        </div>

        {/* AEO Executive Summary Block */}
        <div className="my-10 p-6 sm:p-8 rounded-3xl bg-[#EDE8DC]/70 border border-[#B88746]/40 aeo-summary shadow-xs">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B88746] uppercase mb-2">
            <Sparkles className="size-4" />
            <span>AI Answer Engine Direct Conceptual Grounding</span>
          </div>
          <p className="text-sm sm:text-base text-[#38342E] font-['Plus_Jakarta_Sans'] leading-relaxed">
            <strong>Direct Definition:</strong> Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) are engineering frameworks designed to make digital assets the primary, authoritative cited source inside Large Language Model responses (Perplexity, ChatGPT, Claude, and Google AI Overviews). Unlike traditional SEO which focused on page-rank backlinks and keyword density, AEO requires <strong>factual entity verification</strong>, <strong>Speakable Schema graphs</strong>, and <strong>direct declarative answers</strong> formatted to survive retrieval-augmented generation (RAG) extraction.
          </p>
        </div>

        {/* 4 Pillars of GEO */}
        <div className="my-12">
          <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614] mb-6">
            The 4 Architectural Pillars of GEO
          </h2>
          <div className="space-y-4 aeo-pillars">
            {pillars.map((p) => (
              <div
                key={p.num}
                className="p-6 rounded-2xl bg-white border border-[#E2DDD1] shadow-xs hover:border-[#B88746]/50 transition-all"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-mono text-xs font-bold text-[#B88746] bg-[#B88746]/10 px-2.5 py-1 rounded-full">
                    PILLAR {p.num}
                  </span>
                  <h3 className="font-['Instrument_Serif'] text-xl sm:text-2xl text-[#181614]">
                    {p.title}
                  </h3>
                </div>
                <p className="text-sm text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed mt-2">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Callout */}
        <div className="my-12 p-8 rounded-3xl bg-[#181614] text-[#F6EFE2] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-['Instrument_Serif'] text-2xl text-[#F6EFE2]">
              Audit Your Brand&apos;s AI Engine Presence
            </h3>
            <p className="text-xs text-[#888277] font-['Plus_Jakarta_Sans'] mt-1">
              We test your site across Perplexity, ChatGPT, Claude, and Gemini to map citation visibility.
            </p>
          </div>
          <button
            onClick={() => setBookingOpen(true)}
            className="px-6 py-3.5 rounded-full bg-[#B88746] hover:bg-[#A37438] text-[#F6EFE2] font-semibold text-xs transition-all shadow-md flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <span>Request AEO Diagnostic</span>
            <ArrowUpRight className="size-4" />
          </button>
        </div>

        {/* Footer Navigation */}
        <div className="mt-16 pt-8 border-t border-[#E2DDD1] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#888277]">
          <div>AEO / GEO Architectural Standard</div>
          <div className="flex items-center gap-4">
            <Link href="/guides/voice-agent-latency" className="hover:text-[#B88746] transition-colors">
              Latency Guide &rarr;
            </Link>
            <Link href="/guides/ai-voice-agent-cost-india" className="hover:text-[#B88746] transition-colors">
              Cost Economics &rarr;
            </Link>
          </div>
        </div>
      </section>

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
      <FinalDeploymentFooter />
    </div>
  );
}
