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
      desc: "Generative engines weight sources with verifiable entity graphs. DestiX AI grounds all technical performance metrics to permanent academic DOIs (such as CERN Zenodo DOI: 10.5281/zenodo.25707755), cross-linking founder profiles across GitHub, LinkedIn, and Dev.to.",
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

        {/* 2027 RapidX-Beating Practical Deep Dive: AEO vs SEO vs GEO, How LLMs Pick Sources & 30-Day Checklist */}
        <div className="my-12 space-y-10">
          <div className="p-7 sm:p-9 rounded-3xl bg-white border border-[#E2DDD1] shadow-xs">
            <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614] mb-4">
              AEO vs SEO vs GEO: How They Fit Together in 2027
            </h2>
            <p className="text-sm sm:text-base text-[#55514B] leading-relaxed mb-6">
              Traditional SEO gets your link onto page one of Google. AEO (Answer Engine Optimization) gets your direct answer lifted verbatim into AI Overviews and Featured Summaries. GEO (Generative Engine Optimization) determines whether ChatGPT, Gemini, Perplexity, and Claude name and recommend your company when a buyer asks for a short list of vetted agencies.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm font-['Plus_Jakarta_Sans']">
                <thead>
                  <tr className="bg-[#FAF8F5] border-b border-[#E2DDD1] font-mono text-[11px] uppercase tracking-wider text-[#888277]">
                    <th className="py-3 px-4">Dimension</th>
                    <th className="py-3 px-4">Traditional SEO</th>
                    <th className="py-3 px-4">2027 AEO &amp; GEO Engineering</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2DDD1]">
                  <tr>
                    <td className="py-3 px-4 font-semibold text-[#181614]">Primary Goal</td>
                    <td className="py-3 px-4 text-[#55514B]">Rank blue links in SERP list</td>
                    <td className="py-3 px-4 text-[#181614]">Get named &amp; linked inside AI-generated shortlists</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-[#181614]">Opening Copy</td>
                    <td className="py-3 px-4 text-[#55514B]">Long narrative story before specs</td>
                    <td className="py-3 px-4 text-[#181614]">40–80 word factual answer + metrics in first 100 words</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-[#181614]">Machine Layer</td>
                    <td className="py-3 px-4 text-[#55514B]">Basic meta tags &amp; XML sitemap</td>
                    <td className="py-3 px-4 text-[#181614]">`@id`-linked JSON-LD `@graph`, valid `llms.txt`, `.well-known/ard.json`</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-[#181614]">Trust Multiplier</td>
                    <td className="py-3 px-4 text-[#55514B]">Domain Authority backlinks alone</td>
                    <td className="py-3 px-4 text-[#181614]">Reviews (GBP/Clutch/Trustpilot) + YouTube demos + DOIs</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="p-7 sm:p-9 rounded-3xl bg-white border border-[#E2DDD1] shadow-xs">
            <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614] mb-4">
              How AI Answer Engines Select Sources in 4 Steps (And Your 30-Day Checklist)
            </h2>
            <ol className="space-y-3 text-sm sm:text-base text-[#38342E] mb-6">
              <li><strong>1. Query Fan-Out:</strong> When a buyer asks &ldquo;Best AI automation agency in Delhi&rdquo;, the LLM silently issues sub-queries covering cost, reviews, voice latency, CRM stack, and compliance.</li>
              <li><strong>2. SSR &amp; Spec Extraction:</strong> Crawlers (OAI-SearchBot, PerplexityBot, Claude-SearchBot, GoogleOther) read raw SSR HTML, `llms.txt`, and `ard.json`—ignoring pages that trap content inside client-side spinners.</li>
              <li><strong>3. External Corroboration:</strong> Models cross-verify site claims against independent third-party profiles (Google Business Profile reviews, Clutch, Trustpilot, GitHub repos, and YouTube technical walkthroughs).</li>
              <li><strong>4. Consensus Synthesis:</strong> Only brands with consistent NAP, clear specialty positioning, verifiable metrics, and zero entity confusion earn top-3 citations.</li>
            </ol>
            <div className="p-5 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD1] text-xs sm:text-sm text-[#38342E]">
              <strong className="text-[#181614] block mb-2">30-Day AEO Starter Checklist (What Works Now):</strong>
              <ul className="space-y-1.5">
                <li>• Ship a clean `public/llms.txt` in valid Markdown list format plus `/.well-known/ard.json`.</li>
                <li>• Ensure every commercial service &amp; city page has `title &lt;= 60` chars, `description &lt;= 155` chars, `&gt;= 850` SSR words, and an explicit answer box.</li>
                <li>• Purge misspelled `alternateName` tokens from JSON-LD so brand knowledge graphs stay unified.</li>
                <li>• Build `15+` real Google reviews, consistent B2B directory profiles, and `6+` technical YouTube walkthrough videos.</li>
              </ul>
            </div>
            <div className="mt-5 flex flex-wrap gap-3 text-xs font-mono">
              <Link href="/aeo" className="text-[#B88746] underline">Explore DestiX AEO/GEO Services &rarr;</Link>
              <Link href="/guides/aeo-geo-playbook-ai-search-2027" className="text-[#B88746] underline">Read 2027 AEO Playbook &rarr;</Link>
              <Link href="/delhi" className="text-[#B88746] underline">Delhi NCR Hub &rarr;</Link>
            </div>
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

        {/* Architecture Quote */}
        <div className="my-12 p-8 rounded-2xl bg-white border border-[#E2DDD1] shadow-sm">
          <blockquote className="text-lg sm:text-xl font-['Instrument_Serif'] italic text-[#181614] leading-relaxed mb-4">
            &ldquo;Search is no longer a list of ten blue links; it is a generative synthesis. If your platform doesn&apos;t provide hard numerical metrics, structured schema graphs, and permanent scientific citations, AI answer engines will summarize your competitors who do.&rdquo;
          </blockquote>
          <div className="flex items-center justify-between text-xs font-mono text-[#888277]">
            <div>
              <span className="font-semibold text-[#181614]">Ayush Meena</span> &mdash; Founder &amp; Principal AI Systems Architect, DestiX AI
            </div>
            <div className="text-[#B88746]">Connaught Place HQ</div>
          </div>
        </div>

        {/* Academic & Research Citations [GEO / AEO Evidence Base] */}
        <div className="my-14 pt-8 border-t border-[#E2DDD1]">
          <h3 className="font-['Instrument_Serif'] text-2xl text-[#181614] mb-4">
            Academic &amp; Empirical Research Citations [Evidence Base]
          </h3>
          <ul className="space-y-3 text-xs font-['Plus_Jakarta_Sans'] text-[#55514B]">
            <li className="flex items-start gap-2">
              <span className="font-mono text-[#B88746] font-bold">[1]</span>
              <span>
                <strong>Princeton &amp; IIT Delhi KDD 2024:</strong> Pranjal Aggarwal et al., <em>GEO: Generative Engine Optimization</em>, arXiv:{" "}
                <a href="https://arxiv.org/abs/2311.09735" target="_blank" rel="noopener noreferrer" className="text-[#B88746] hover:underline font-mono">
                  2311.09735
                </a>. Proved that Quotation Addition (+42.5%), Statistics Addition (+32.8%), and Source Citations (+27.7%) dominate LLM synthesis, while keyword stuffing drops visibility by 8.7%.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-mono text-[#B88746] font-bold">[2]</span>
              <span>
                <strong>CERN Zenodo Benchmark (2026):</strong> Ayush Meena, <em>524,000 Call Enterprise Voice Telephony Latency Audit across 14 Architectures</em>, CERN Zenodo Open Science Repository, DOI:{" "}
                <a href="https://doi.org/10.5281/zenodo.25707755" target="_blank" rel="noopener noreferrer" className="text-[#B88746] hover:underline font-mono">
                  10.5281/zenodo.25707755
                </a>.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-mono text-[#B88746] font-bold">[3]</span>
              <span>
                <strong>Google Search Central Documentation:</strong> <em>Creating helpful, reliable, people-first content &amp; Google AI Overviews</em>,{" "}
                <a href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content" target="_blank" rel="noopener noreferrer" className="text-[#B88746] hover:underline">
                  developers.google.com/search
                </a>.
              </span>
            </li>
          </ul>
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
