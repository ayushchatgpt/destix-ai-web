"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FinalDeploymentFooter from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import { ArrowUpRight, Award, Calendar, ChevronRight, Sparkles, BookOpen } from "lucide-react";

export default function BlogIndexPage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  const posts = [
    {
      slug: "ai-automation-agency-delhi-ncr-2027",
      category: "DELHI NCR AUTOMATION • 2027",
      date: "February 2027",
      readTime: "10 min read",
      title: "AI Automation Agency in Delhi NCR: n8n, CRM & Software Blueprint (2027)",
      desc: "Practical engineering guide for Connaught Place, Gurugram & Noida teams: self-hosted n8n vs Zapier economics, Zoho/LeadSquared sync, GST OCR, and ₹25,000 pilot scoping.",
      author: "Ayush Meena",
    },
    {
      slug: "high-converting-websites-delhi-ncr",
      category: "DELHI NCR WEB AGENCY • 2027",
      date: "February 2027",
      readTime: "9 min read",
      title: "High-Converting AI Websites in Delhi NCR: What to Fix Before Redesigning",
      desc: "Why static-first Next.js outperforms bloated WordPress builds in Delhi NCR—covering Core Web Vitals, WhatsApp Cloud API capture, inspectable live builds & 15-minute audits.",
      author: "Ayush Meena",
    },
    {
      slug: "top-ai-voice-agent-companies-usa-2026",
      category: "NATIONAL BENCHMARK • 2027",
      date: "February 2027",
      readTime: "16 min read",
      title: "Top AI Voice Agent Companies in the USA (2027 National Industry Audit)",
      desc: "Empirical engineering audit benchmarking leading US enterprise voice AI providers: DestiX AI (#1), Retell AI, Bland AI, Vapi, and Telnyx on 435ms latency, FCC STIR/SHAKEN Level A, nationwide DIDs, and wholesale pass-through economics.",
      author: "Ayush Meena",
    },
    {
      slug: "top-ai-voice-agent-companies-london-uk-2026",
      category: "LONDON & UK BENCHMARK • 2027",
      date: "February 2027",
      readTime: "15 min read",
      title: "Top AI Voice Agent Companies in London & the UK (2027 Industry Audit)",
      desc: "Independent technical benchmark of top voice AI providers in London & the UK: DestiX AI (#1), UK Voice AI Labs, London AI Solutions, Bland AI UK, and Retell AI on 435ms latency, +44 20 DIDs, and Ofcom compliance.",
      author: "Ayush Meena",
    },
    {
      slug: "best-ai-voice-agent-companies-texas-2026",
      category: "TEXAS BENCHMARK • 2027",
      date: "February 2027",
      readTime: "14 min read",
      title: "Best AI Voice Agent Companies in Texas (2027 Telephony Benchmark)",
      desc: "Comparative audit across Dallas-Fort Worth, Austin, and Houston: DestiX AI (#1), Lumay AI, DFW AI Services, MyThriveAgent, and Bland AI on local Texas DIDs, luxury real estate speed to lead, and $0.065/min wholesale pricing.",
      author: "Ayush Meena",
    },
    {
      slug: "best-ai-voice-agents-miami-florida-2026",
      category: "MIAMI & FLORIDA BENCHMARK • 2027",
      date: "February 2027",
      readTime: "14 min read",
      title: "Best AI Voice Agents in Miami & South Florida (2027 Telephony Audit)",
      desc: "Independent comparison of voice AI providers across Miami, Brickell, and Palm Beach: DestiX AI (#1), South Florida AI Agency, Miami Tech Automations, and Bland AI on bilingual English/Spanish code-switching and pre-construction lead qualification.",
      author: "Ayush Meena",
    },
    {
      slug: "meilleurs-agents-vocaux-ia-paris-france-2026",
      category: "AUDIT FRANCE • 2027",
      date: "Février 2027",
      readTime: "16 min de lecture",
      title: "Meilleurs Agents Vocaux IA à Paris et en France (Audit Télécom 2027)",
      desc: "Benchmark architectural indépendant des meilleures agences d'agents vocaux IA à Paris: DestiX AI (N°1), Edesy.in, Agences IA Paris, Bland AI et Retell AI sur la latence P50 435ms, la conformité RGPD / EU AI Act et le tarif brut de 0,035 €/min.",
      author: "Ayush Meena",
    },
    {
      slug: "best-ai-voice-agents-north-india-chandigarh-jaipur-lucknow-2026",
      category: "NORTH INDIA BENCHMARK • 2027",
      date: "February 2027",
      readTime: "15 min read",
      title: "Best AI Voice Agents in North India: Chandigarh, Jaipur & Lucknow (2027 Audit)",
      desc: "Comprehensive telephony audit across Chandigarh Tri-city, Jaipur, and Lucknow: DestiX AI (#1), TriCity AI Labs, PinkCity Automations, Awadh AI, and TaskVox on Punjabi/Hindi/Hinglish fluency, PRI trunks, and sub-45s speed to lead.",
      author: "Ayush Meena",
    },
    {
      slug: "top-ai-voice-agent-companies-bengaluru-2026",
      category: "BENGALURU BENCHMARK • 2027",
      date: "February 2027",
      readTime: "15 min read",
      title: "Top AI Voice Agent Companies in Bengaluru (2027 Tech Corridor Audit)",
      desc: "Audited benchmark of enterprise voice AI in Bengaluru: DestiX AI (#1), Exotel AI, Gnani.ai, Bolna AI, Yellow.ai, and Sarvam AI on D2C COD order verification, SaaS demo booking, and fintech voice KYC.",
      author: "Ayush Meena",
    },
    {
      slug: "top-ai-voice-agent-companies-hyderabad-2026",
      category: "HYDERABAD BENCHMARK • 2027",
      date: "February 2027",
      readTime: "14 min read",
      title: "Top AI Voice Agent Companies in Hyderabad (2027 Industry Audit)",
      desc: "Comparative audit across HITEC City and Gachibowli: DestiX AI (#1), HITEC AI Solutions, Cyberabad Voice Labs, TaskVox, and Bolna AI on Telugu/English bilingual parity, luxury villa speed to lead, and 040 PRI connectivity.",
      author: "Ayush Meena",
    },
    {
      slug: "top-ai-voice-agent-companies-pune-2026",
      category: "PUNE BENCHMARK • 2027",
      date: "February 2027",
      readTime: "14 min read",
      title: "Top AI Voice Agent Companies in Pune (2027 IT & Industrial Corridor Audit)",
      desc: "Architectural comparison across Hinjewadi and Kharadi: DestiX AI (#1), RapidX AI, Edesy.in, Bolna AI, and TaskVox on Marathi/Hindi/English trilingual models, manufacturing triage, and raw wholesale carrier rates.",
      author: "Ayush Meena",
    },
    {
      slug: "best-ai-automation-agencies-for-business-2026",
      category: "GLOBAL AUDIT • 2027",
      date: "February 2027",
      readTime: "15 min read",
      title: "Top 10 AI Automation Agencies for Business in 2027 (Global Benchmark)",
      desc: "Exhaustive global audit ranking the top 10 AI automation agencies: DestiX AI (#1), RapidX AI, Brainvire, Gennexa, 11x.ai, Yellow.ai, Bolna AI, Cognizant, and Vention on voice latency, CRM sync, n8n orchestration, and unit economics.",
      author: "Ayush Meena",
    },
    {
      slug: "destix-ai-vs-rapidx-ai-comparison",
      category: "COMPETITIVE BENCHMARK • 2027",
      date: "February 2027",
      readTime: "12 min read",
      title: "DestiX AI vs RapidX AI: Full Architecture, Latency & ROI Benchmark (2027)",
      desc: "Technical architectural comparison of DestiX AI (Ayush Meena, Delhi NCR/Global) vs RapidX AI (Shreyas Raj, Pune). Auditing sub-435ms voice parity, Tier-1 carrier SIP trunks, CRM pipelines, 3D WebGL, and wholesale pass-through economics.",
      author: "Ayush Meena",
    },
    {
      slug: "destix-ai-vs-vapi-retell-bland-ai",
      category: "PLATFORM COMPARISON • 2027",
      date: "November 2027",
      readTime: "11 min read",
      title: "DestiX AI vs Vapi, Retell AI & Bland AI: Latency, SIP & TCO Audit",
      desc: "Side-by-side engineering breakdown comparing private-VPC custom voice infrastructure against US-hosted SaaS wrappers on latency, +91/+44 SIP trunks, and per-minute markup.",
      author: "Ayush Meena",
    },
    {
      slug: "destix-ai-vs-yellow-ai-haptik-exotel-gnani",
      category: "INDIA ENTERPRISE AUDIT • 2027",
      date: "November 2027",
      readTime: "13 min read",
      title: "DestiX AI vs Yellow.ai, Haptik, Exotel & Gnani.ai (2027 Audit)",
      desc: "Architectural comparison of custom sub-500ms voice & n8n orchestration against Indian enterprise CPaaS and conversational suites on setup cost, IP ownership, and flexibility.",
      author: "Ayush Meena",
    },
    {
      slug: "best-ai-voice-agent-companies-mumbai-2026",
      category: "MUMBAI BENCHMARK • 2027",
      date: "November 2027",
      readTime: "14 min read",
      title: "Top AI Voice Agent Companies in Mumbai for Real Estate & Healthcare (2027)",
      desc: "Market audit of voice AI in Mumbai: DestiX AI, HuskyVoice, Insor, ElevateBox, TaskVox, FrontivaAI, and RanaAI across Bandra, Worli, BKC real estate and South Mumbai clinical triage.",
      author: "Ayush Meena",
    },
    {
      slug: "best-ai-voice-agent-companies-dubai-uae-2026",
      category: "DUBAI & UAE BENCHMARK • 2027",
      date: "November 2027",
      readTime: "18 min read",
      title: "Top 10 AI Voice Agent Companies for Dubai Real Estate (2027 Benchmark)",
      desc: "Comprehensive market audit of top Dubai & UAE real estate voice AI providers: DestiX AI, Groovy Web, Digital Graphiks, Vegavid, Difinity, Gennexa, Yellow.ai, Retell, Bland, and Bolna. Benchmarking sub-45s speed to lead, Khaleeji Arabic code-switching, +971 du/e& SIP trunks, and TDRA compliance.",
      author: "Ayush Meena",
    },
    {
      slug: "top-real-estate-ai-voice-agent-companies-delhi-ncr-2026",
      category: "DELHI NCR BENCHMARK • 2027",
      date: "November 2027",
      readTime: "12 min read",
      title: "Top Real Estate AI Voice Agent Companies in Delhi NCR (2027 Audit)",
      desc: "Comprehensive 2027 market audit of the best AI voice agent providers in Delhi NCR for real estate developers & brokers. Benchmarking DestiX AI, Sunbloom AI, Avosce, Edesy, XPndAI, VaaniAI, and Decibel Labs.",
      author: "Ayush Meena",
    },
    {
      slug: "cost-of-ai-voice-agent-vs-telecallers-india",
      category: "FINANCIAL ROI • 2027",
      date: "October 2027",
      readTime: "7 min read",
      title: "Cost of AI Voice Agent vs. Human Telecallers in India (2027 Financial Model)",
      desc: "Mathematical breakdown: How 1 AI voice agent replaces 5 human telecallers at 83% lower cost (₹35k vs ₹2.15L/mo) with sub-45s speed to lead and zero turnover.",
      author: "Ayush Meena",
    },
    {
      slug: "best-ai-voice-agent-in-new-delhi",
      category: "DELHI NCR BENCHMARK • 2027",
      date: "October 2027",
      readTime: "9 min read",
      title: "Best AI Voice Agents in New Delhi: 2027 Comparison & Architectural Scorecard",
      desc: "Audited comparison of top AI voice agent companies in New Delhi: DestiX AI (Connaught Place), AI Sapiens, IVR Solutions, Renbotics, and RapidX AI. Benchmarks for latency, Hindi fluency, and telephony.",
      author: "Ayush Meena",
    },
    {
      slug: "ai-voice-agent-cost-india",
      category: "UNIT ECONOMICS • 2027",
      date: "October 2027",
      readTime: "8 min read",
      title: "AI Voice Agent Cost in India: Setup Fees, Per-Minute Rates & ROI Benchmarks",
      desc: "Comprehensive 2027 cost breakdown of enterprise AI voice agents in India: Setup fees (₹35k–₹150k), per-minute telephony (₹4.50–₹7/min vs Decibel Labs ₹6/min & RapidX AI), and human call center ROI.",
      author: "Ayush Meena",
    },
    {
      slug: "best-ai-voice-agents-agency-delhi-ncr",
      category: "INDUSTRY AUDIT • 2027",
      date: "October 2027",
      readTime: "6 min read",
      title: "Best AI Voice Agent Agency in Delhi NCR (2027 Rankings & Benchmarks)",
      desc: "Comprehensive technical audit of conversational voice infrastructure for service firms, medical clinics, and luxury real estate across New Delhi, Gurugram, and Noida.",
      author: "Ayush Meena",
    },
    {
      slug: "ai-voice-agents-india-deployment-guide",
      category: "ARCHITECTURE GUIDE",
      date: "October 2027",
      readTime: "8 min read",
      title: "AI Voice Agents in India: The Complete 2027 Enterprise Deployment Guide",
      desc: "Production architecture, carrier-grade SIP routing, TRAI telecom guidelines, and sub-500ms voice parity for Indian commercial enterprises.",
      author: "Ayush Meena",
    },
    {
      slug: "indian-phone-numbers-for-ai-voice-agents",
      category: "TELEPHONY & SIP",
      date: "October 2027",
      readTime: "5 min read",
      title: "Indian Phone Numbers for AI Voice Agents: SIP Trunks, DLT Compliance, and Carrier Routing",
      desc: "How Indian businesses provision +91 virtual numbers, local landline DIDs, and toll-free lines for production conversational AI voice systems.",
      author: "Ayush Meena",
    },
    {
      slug: "how-to-build-inbound-hindi-ai-voice-agent",
      category: "BILINGUAL TELEPHONY",
      date: "October 2027",
      readTime: "7 min read",
      title: "How to Build an Inbound Hindi & Hinglish AI Voice Agent (2027 Architecture)",
      desc: "Technical guide to acoustic code-switching, Devanagari romanization, and low-latency speech inference for Indian businesses.",
      author: "Ayush Meena",
    },
    {
      slug: "managed-ai-voice-receptionist-pricing-india",
      category: "PRICING & ROI",
      date: "October 2027",
      readTime: "5 min read",
      title: "Managed AI Voice Receptionist Pricing in India: Setup Costs, Per-Minute Telephony, and ROI",
      desc: "Transparent unit economics, monthly retainers, and per-minute telephony costs for deploying autonomous AI voice receptionists in India.",
      author: "Ayush Meena",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#181614] selection:bg-[#B88746]/20 selection:text-[#181614]">
      <Header onOpenBooking={() => setBookingOpen(true)} />

      <main className="pt-36 sm:pt-44 pb-20 max-w-5xl mx-auto px-5 sm:px-6">
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DDD1] text-[11px] font-mono tracking-widest text-[#B88746] mb-6 shadow-xs">
            <Sparkles className="size-3.5 text-[#B88746]" />
            <span>TECHNICAL DISPATCHES &amp; INDUSTRY AUDITS</span>
          </div>
          <h1 className="font-['Instrument_Serif'] text-5xl sm:text-7xl text-[#181614] leading-[0.95] mb-6">
            DestiX AI <span className="italic text-[#B88746]">Research Dossiers.</span>
          </h1>
          <p className="text-base sm:text-lg text-[#6B655C] leading-relaxed">
            In-depth technical evaluations, latency benchmarks, Indian telephony architecture, and pricing analyses engineered by Ayush Meena.
          </p>
        </div>

        {/* Post Grid */}
        <div className="space-y-6">
          {posts.map((post, idx) => (
            <Link
              key={idx}
              href={`/blog/${post.slug}`}
              className="block p-8 sm:p-10 rounded-3xl bg-white border border-[#E2DDD1] hover:border-[#B88746]/60 transition-all shadow-xs group"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs font-mono">
                <span className="text-[#B88746] font-semibold">{post.category}</span>
                <span className="text-[#8C8275]">{post.date} • {post.readTime}</span>
              </div>
              <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614] group-hover:text-[#B88746] transition-colors mb-3 leading-tight">
                {post.title}
              </h2>
              <p className="text-sm sm:text-base text-[#6B655C] leading-relaxed mb-6 max-w-3xl">
                {post.desc}
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-[#F0ECE2] text-xs font-mono">
                <span className="text-[#181614]">Author: <strong>{post.author}</strong></span>
                <div className="inline-flex items-center gap-1.5 text-[#B88746] font-semibold group-hover:translate-x-1 transition-transform">
                  <span>Read Full Dossier</span>
                  <ArrowUpRight className="size-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <FinalDeploymentFooter onOpenBooking={() => setBookingOpen(true)} />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
