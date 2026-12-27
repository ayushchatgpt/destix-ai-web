"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FinalDeploymentFooter from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import {
  MessageSquare,
  Bot,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  ArrowUpRight,
  Zap,
  Globe,
  Database,
  Lock,
  Sparkles,
  Users,
  Smartphone,
} from "lucide-react";

export default function AiChatbotsPage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  const features = [
    {
      title: "Grounded Hybrid RAG Architecture",
      desc: "Combines dense vector embeddings with sparse keyword search and deterministic rule filters. Strictly zero hallucination—every response cites verified company SOPs and inventory.",
      tag: "ZERO HALLUCINATION",
      metric: "99.8% Accuracy",
    },
    {
      title: "Official Meta WhatsApp Cloud API",
      desc: "Native integration with green-tick verified WhatsApp business accounts. Sends dynamic media, PDFs, location pins, and interactive button menus with sub-500ms delivery.",
      tag: "WHATSAPP NATIVE",
      metric: "< 500ms Delivery",
    },
    {
      title: "Multilingual Code-Switching",
      desc: "Understands and responds fluently in English, Hindi, Hinglish, Arabic, Spanish, French, German, and 20+ languages with colloquial dialect recognition.",
      tag: "20+ LANGUAGES",
      metric: "Sub-Sentence Switching",
    },
    {
      title: "Seamless Human Desk Escalation",
      desc: "Detects caller frustration, sentiment drops, or high-intent enterprise requests and instantly hands off chat history to live human agents via Slack or Zendesk.",
      tag: "HUMAN-IN-THE-LOOP",
      metric: "< 2s Escalation",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#181614] selection:bg-[#B88746]/20 selection:text-[#181614]">
      <Header onOpenBooking={() => setBookingOpen(true)} />

      <main className="pt-36 sm:pt-44 pb-24 max-w-6xl mx-auto px-5 sm:px-6">
        {/* Breadcrumb Strip */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-[#888277] mb-8">
          <Link href="/" className="hover:text-[#181614] transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#B88746]" />
          <Link href="/solutions" className="hover:text-[#181614] transition-colors">Solutions</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#B88746]" />
          <span className="text-[#181614] font-semibold">AI Chatbots</span>
        </nav>

        {/* Hero Section */}
        <header className="mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DDD1] text-[11px] font-mono tracking-widest text-[#B88746] font-bold uppercase mb-6 shadow-2xs">
            <Bot className="size-3.5 text-[#B88746]" />
            <span>GROUNDED CONVERSATIONAL AI // DESTIX AI</span>
          </div>
          <h1 className="font-['Instrument_Serif'] text-5xl sm:text-7xl md:text-8xl text-[#181614] leading-[0.95] mb-6">
            Grounded Enterprise{" "}
            <span className="italic text-[#B88746]">AI Chatbots.</span>
          </h1>
          <p className="text-base sm:text-lg text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed max-w-3xl mb-8">
            Engineered by Principal AI Systems Architect Ayush Meena. We deploy enterprise AI chatbots and WhatsApp agents strictly grounded in your proprietary documents, product catalogs, and databases—delivering instant 24/7 customer conversion with zero hallucinations.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button
              onClick={() => setBookingOpen(true)}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#181614] hover:bg-[#B88746] text-[#F6F4EE] font-semibold text-sm transition-all duration-300 shadow-md flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>Schedule Chatbot Architecture Consultation</span>
              <ArrowUpRight className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
            <Link
              href="/pricing"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white border border-[#E2DDD1] hover:border-[#181614] text-[#181614] font-semibold text-sm transition-all duration-300 text-center"
            >
              Inspect Transparent Pricing
            </Link>
          </div>
        </header>

        {/* Feature Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-white border border-[#E2DDD1] shadow-xs hover:border-[#B88746]/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono tracking-wider uppercase text-[#B88746] bg-[#B88746]/10 px-2.5 py-1 rounded-full font-semibold">
                    {feat.tag}
                  </span>
                  <span className="font-mono text-xs font-bold text-[#181614]">{feat.metric}</span>
                </div>
                <h3 className="font-['Instrument_Serif'] text-2xl sm:text-3xl text-[#181614] mb-3">
                  {feat.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed mb-6">
                  {feat.desc}
                </p>
              </div>
              <div className="pt-4 border-t border-[#E2DDD1]/60 flex items-center gap-2 text-xs font-semibold text-[#181614]">
                <CheckCircle2 className="size-4 text-[#B88746]" />
                <span>Deterministic Enterprise Guardrails</span>
              </div>
            </div>
          ))}
        </section>

        {/* Hybrid RAG Architecture & Omnichannel Matrix */}
        <section className="mb-20 p-8 sm:p-12 rounded-3xl bg-white border border-[#E2DDD1] shadow-xs">
          <div className="max-w-3xl mb-10">
            <span className="text-[11px] font-mono tracking-widest uppercase text-[#B88746] font-semibold block mb-2">
              2027 Hybrid RAG &amp; Omnichannel Architecture
            </span>
            <h2 className="font-['Instrument_Serif'] text-3xl sm:text-5xl text-[#181614] mb-4">
              Zero-Hallucination Grounding Across Web, WhatsApp &amp; Instagram
            </h2>
            <p className="text-sm sm:text-base text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed">
              Generic ChatGPT wrappers invent prices, quote wrong inventory, and leak leads. DestiX AI builds hybrid dense + BM25 vector retrieval pipelines (pgvector / Pinecone) with mandatory source-chunk verification, sub-800ms time-to-first-token, and direct CRM handoff.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="p-6 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD1]">
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#B88746] font-bold mb-2">CHANNEL 01</div>
              <h3 className="font-['Instrument_Serif'] text-2xl text-[#181614] mb-2">Web Conversion Concierge</h3>
              <p className="text-xs sm:text-sm text-[#55514B] leading-relaxed">
                Lightweight Next.js widget grounded in your pricing, case studies, and inventory docs. Captures name, company, WhatsApp/phone, and books directly into Cal.com or Calendly—plus triggers a sub-45s AI voice callback on request.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD1]">
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#B88746] font-bold mb-2">CHANNEL 02</div>
              <h3 className="font-['Instrument_Serif'] text-2xl text-[#181614] mb-2">Official Meta WhatsApp Cloud API</h3>
              <p className="text-xs sm:text-sm text-[#55514B] leading-relaxed">
                Zero per-message markup. Understands text, voice notes (Hindi, Hinglish, English, Arabic, French), and PDF brochures. Sends floor plans, payment links, and appointment passes while syncing 14 structured fields to Zoho, HubSpot, or LeadSquared.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD1]">
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#B88746] font-bold mb-2">CHANNEL 03</div>
              <h3 className="font-['Instrument_Serif'] text-2xl text-[#181614] mb-2">Internal Ops &amp; Support Copilot</h3>
              <p className="text-xs sm:text-sm text-[#55514B] leading-relaxed">
                Private Slack, Teams, or web portal assistant connected to SOPs, ERP stock, and support tickets inside your AWS/GCP VPC—cutting Tier-1 support resolution time by up to 70% with automatic human escalation on edge cases.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-[#E2DDD1] text-xs sm:text-sm text-[#55514B]">
            <div>
              <h3 className="font-['Instrument_Serif'] text-2xl text-[#181614] mb-2">Structured Lead Capture Schema</h3>
              <p className="leading-relaxed">
                Every qualified chat emits a typed JSON payload containing lead intent, budget band, timeline, preferred location, transcript summary, and CRM deal ID—routed via self-hosted n8n webhooks with automatic dead-letter retries.
              </p>
            </div>
            <div>
              <h3 className="font-['Instrument_Serif'] text-2xl text-[#181614] mb-2">Transparent Deployment Economics</h3>
              <p className="leading-relaxed">
                14-day pilot chatbot builds start at ₹25,000 / $1,500, with full omnichannel RAG + CRM production suites from ₹45,000 – ₹1,50,000 one-time. LLM tokens and Meta Cloud API fees are billed at raw provider cost with zero agency markup.
              </p>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#181614] text-[#F6F4EE] border border-[#33302B] text-center">
          <h2 className="font-['Instrument_Serif'] text-3xl sm:text-5xl text-white mb-4">
            Convert Every Chat Into Revenue.
          </h2>
          <p className="text-sm sm:text-base text-[#BDBAA8] max-w-xl mx-auto mb-8 font-['Plus_Jakarta_Sans']">
            Deploy grounded, multilingual AI chatbots that engage prospects in real time across WhatsApp and your website.
          </p>
          <button
            onClick={() => setBookingOpen(true)}
            className="px-8 py-4 rounded-full bg-[#B88746] hover:bg-[#D4A359] text-[#181614] font-semibold text-sm transition-all duration-300 shadow-lg cursor-pointer"
          >
            Deploy Enterprise Chatbot
          </button>
        </div>
      </main>

      <FinalDeploymentFooter onOpenBooking={() => setBookingOpen(true)} />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}