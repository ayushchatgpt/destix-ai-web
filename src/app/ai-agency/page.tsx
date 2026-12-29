"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FinalDeploymentFooter from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import VoiceDemoConsole from "@/components/VoiceDemoConsole";
import {
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  PhoneCall,
  Globe,
  Cpu,
  Layers,
  Database,
  Lock,
  Workflow,
  Server,
  Award,
  Clock,
  Zap,
  Building2,
  DollarSign,
  Scale,
  Plus,
  Minus,
} from "lucide-react";

export default function AiAgencyPage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const globalPractices = [
    {
      num: "01",
      title: "Sovereign Private-Cloud n8n OS",
      subtitle: "Deterministic Enterprise Webhook & Workflow Mesh",
      desc: "Private Dockerized n8n clusters deployed inside your AWS, GCP, or EU VPC. Cuts recurring Zapier/Make SaaS task bills by 70% to 85% with full data residency and zero third-party leak.",
      href: "/services/n8n-automation",
      tag: "AI AUTOMATION",
      metric: "70–85% Cost Cut",
    },
    {
      num: "02",
      title: "AI Websites & 3D WebGL Flagships",
      subtitle: "Static-First Next.js, Three.js & AI Lead Capture",
      desc: "Conversion websites starting from ₹50,000 / $1,000 and 60 FPS WebGL showcases wired straight to WhatsApp Cloud API, CRM webhooks, and structured AEO/GEO schemas.",
      href: "/websites",
      tag: "AI WEB AGENCY",
      metric: "Sub-1.2s LCP",
    },
    {
      num: "03",
      title: "Custom AI Software & RAG Portals",
      subtitle: "Next.js 16 + Python FastAPI + PostgreSQL/pgvector",
      desc: "Focused internal operational dashboards, admin portals, ETL bridges, and grounded RAG assistants built cleanly when off-the-shelf SaaS hits a wall.",
      href: "/services/software-development",
      tag: "CUSTOM SOFTWARE",
      metric: "100% Client IP",
    },
    {
      num: "04",
      title: "Bi-Directional CRM & WhatsApp Sync",
      subtitle: "Sub-2s HubSpot, Salesforce, Zoho & LeadSquared Sync",
      desc: "Connects Meta/Google ads, website forms, official 0%-markup WhatsApp Cloud API flows, and telephony calls directly into structured 14-field CRM pipelines.",
      href: "/services/crm-automation",
      tag: "ENTERPRISE CRM",
      metric: "< 2s Sync",
    },
    {
      num: "05",
      title: "Sub-500ms AI Voice Telephony",
      subtitle: "435ms P50 Analytical Baseline & SIP Carrier Trunks",
      desc: "Inbound zero-hold receptionists and <45s outbound qualification over +91 Tata/Airtel PRI, +44 BT, +1 STIR/SHAKEN, and +971 TDRA trunks at wholesale carrier rates.",
      href: "/voice-agents",
      tag: "VOICE SYSTEMS",
      metric: "435ms P50",
    },
    {
      num: "06",
      title: "Technical SEO, AEO & GEO",
      subtitle: "JSON-LD @graph, /llms.txt & Crawl Architecture",
      desc: "Intent-separated SSR page clusters, schema validation, and verified external entity signals designed for Google Search and AI assistant citations.",
      href: "/aeo",
      tag: "SEARCH & AEO",
      metric: "Full SSR + Schema",
    },
  ];

  const globalLocations = [
    { city: "New York City", country: "United States", focus: "Wall Street, Manhattan Luxury Real Estate, B2B SaaS", did: "+1 (212) / (917)", href: "/new-york" },
    { city: "London", country: "United Kingdom", focus: "Mayfair Family Offices, Canary Wharf Fintech, Prime Central London", did: "+44 (20)", href: "/london" },
    { city: "Dubai", country: "United Arab Emirates", focus: "DIFC Sovereign Wealth, Palm Jumeirah & Dubai Hills Real Estate", did: "+971 (4)", href: "/dubai" },
    { city: "New Delhi (HQ)", country: "India (Global Headquarters)", focus: "Connaught Place Central Architecture, Telecom Carrier Core", did: "+91 (11)", href: "/delhi" },
    { city: "Mumbai", country: "India", focus: "Bandra Kurla Complex (BKC) Wealth, Worli Real Estate, Clinics", did: "+91 (22)", href: "/mumbai" },
    { city: "Bengaluru", country: "India", focus: "D2C E-Commerce COD Verification, SaaS Demo Scheduling, Fintech", did: "+91 (80)", href: "/bengaluru" },
  ];

  const scorecard = [
    {
      dimension: "Delivery Model",
      destix: "Direct Principal Systems Architect (Ayush Meena)",
      legacy: "Junior Offshore Account Teams & Coordinators",
      saas: "Self-Serve Black Box (Zero Architecture Support)",
    },
    {
      dimension: "Voice Roundtrip Latency",
      destix: "435ms p50 (Audited Human Conversational Parity)",
      legacy: "N/A (Legacy Touchtone Call Centers)",
      saas: "1,400ms – 2,500ms (High Acoustic Lag)",
    },
    {
      dimension: "Code & IP Ownership",
      destix: "100% Client Sovereign Ownership (Full Transfer)",
      legacy: "Proprietary Consultancy Retainers",
      saas: "0% (Strict Vendor Lock-in & Data Hostage)",
    },
    {
      dimension: "Carrier Minute Pricing",
      destix: "Wholesale Direct Pass-Through (0% Platform Markup)",
      legacy: "High Per-Seat Call Center Markup",
      saas: "300% – 1,000% Arbitrage Markup ($0.15-$0.50/min)",
    },
    {
      dimension: "Financial ROI Covenant",
      destix: "Mandatory 5x Hurdle Rate (Or We Decline Project)",
      legacy: "Time & Materials (No Accountability)",
      saas: "Monthly Recurring Charge Regardless of ROI",
    },
    {
      dimension: "3D Spatial Web Platforms",
      destix: "Native Next.js & Three.js 60 FPS WebGL Flagships",
      legacy: "Separate Multi-Agency Procurement",
      saas: "None (Telephony Only)",
    },
  ];

  const faqs = [
    {
      q: "Why choose DestiX AI over SaaS wrappers or generic offshore web shops?",
      a: "DestiX AI combines founder-led engineering by Ayush Meena, self-hosted n8n orchestration, custom Next.js conversion websites (from ₹50,000 / $1,000 with inspectable live builds like acpdubai.com, birchstays.com, and ayanawoods.com), custom FastAPI/RAG software, and 435ms P50 voice systems (Zenodo DOI 10.5281/zenodo.25707755) with 100% client source-code ownership.",
    },
    {
      q: "What industries benefit most from DestiX AI's infrastructure?",
      a: "Our core revenue architectures are engineered specifically for high-ticket industries where speed-to-lead and brand authority directly dictate seven- and eight-figure transactions: luxury real estate brokerages, private healthcare and aesthetic surgery clinics, high-frequency B2B SaaS, private wealth and family offices, and luxury hospitality.",
    },
    {
      q: "How does the founder-led delivery model work?",
      a: "Every telephony routing topology, prompt state machine, LangGraph cycle, and WebGL shader is directly architected, tested, and shipped by Principal AI Systems Architect Ayush Meena. Clients are never passed off to junior account managers, interns, or subcontracted freelancers.",
    },
    {
      q: "What is the typical deployment timeline for an enterprise engagement?",
      a: "Our high-velocity engineering sprints deploy live, carrier-connected SIP telephony, n8n orchestration, and CRM synchronization in 7 to 14 business days. Custom 3D WebGL digital flagships ship in 21 to 30 days.",
    },
    {
      q: "How does DestiX AI handle telecom and data privacy compliance globally?",
      a: "DestiX AI operates on fully licensed, compliant carrier infrastructure across every deployment market: TRAI and DLT telemarketing guidelines in India (+91), TDRA in the UAE (+971), Ofcom and UK GDPR in Great Britain (+44), and FCC STIR/SHAKEN and TCPA regulations in the United States (+1). Sovereign n8n clusters deploy inside client VPCs with zero data leakage.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#181614] selection:bg-[#B88746]/20 selection:text-[#181614]">
      <Header onOpenBooking={() => setBookingOpen(true)} />

      {/* Hero Header */}
      <section className="pt-36 sm:pt-44 pb-20 border-b border-[#E2DDD1] bg-architectural-grid relative">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDE8DC] border border-[#E2DDD1] text-[11px] font-['JetBrains_Mono'] tracking-[0.2em] text-[#55514B] mb-6 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B88746] animate-beacon" />
              DESTIX AI (MEENA AI) // GLOBAL SYSTEMS STUDIO
            </div>

            <h1 className="font-['Instrument_Serif'] text-5xl sm:text-7xl md:text-8xl text-[#181614] leading-[0.95] mb-6">
              AI Automation, Custom Web &amp;{" "}
              <span className="italic text-[#B88746]">Voice Engineering.</span>
            </h1>

            <p className="text-lg sm:text-2xl text-[#55514B] leading-relaxed mb-8 font-normal max-w-3xl">
              Headquartered in Connaught Place, New Delhi and directed by Principal AI Systems Architect Ayush Meena. We engineer self-hosted n8n operating systems, high-converting Next.js websites, custom AI software, and sub-500ms voice agents—owned outright inside your cloud VPC.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setBookingOpen(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#181614] hover:bg-[#B88746] text-[#F6F4EE] font-semibold text-sm transition-all duration-300 shadow-md group cursor-pointer"
              >
                <span>Commission Studio Engagement</span>
                <div className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center group-hover:bg-white/25 transition-colors">
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#F6F4EE] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </button>

              <Link
                href="/ai-automation-agency-delhi"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#FFFFFF] hover:bg-[#EDE8DC] border border-[#E2DDD1] text-[#181614] text-sm font-semibold transition-all"
              >
                <span>Delhi AI Automation Hub</span>
                <ArrowUpRight className="w-4 h-4 text-[#B88746]" />
              </Link>

              <Link
                href="/ai-web-agency-delhi"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#FFFFFF] hover:bg-[#EDE8DC] border border-[#E2DDD1] text-[#181614] text-sm font-semibold transition-all"
              >
                <span>Delhi AI Web Agency</span>
                <ArrowUpRight className="w-4 h-4 text-[#B88746]" />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-transparent hover:bg-black/5 text-[#55514B] hover:text-[#181614] text-sm font-semibold transition-colors"
              >
                <span>All Services Directory &rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Live Voice Audio Telemetry */}
      <div className="max-w-6xl mx-auto px-5 sm:px-6 my-16">
        <VoiceDemoConsole />
      </div>

      {/* 6 Core Global Practices */}
      <section className="py-20 border-b border-[#E2DDD1] bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <div className="max-w-2xl mb-14">
            <div className="text-[11px] font-['JetBrains_Mono'] uppercase tracking-[0.2em] text-[#B88746] mb-2 font-semibold">
              FULL-STACK ENTERPRISE PRACTICES
            </div>
            <h2 className="font-['Instrument_Serif'] text-4xl sm:text-6xl text-[#181614]">
              Six Practices. One Unified Architecture.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {globalPractices.map((practice, idx) => (
              <Link
                key={idx}
                href={practice.href}
                className="p-8 rounded-3xl bg-[#F6F4EE]/60 border border-[#E2DDD1] hover:border-[#B88746]/60 transition-all duration-300 flex flex-col justify-between group shadow-xs hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-mono tracking-wider uppercase text-[#B88746] bg-[#B88746]/10 px-2.5 py-1 rounded-full font-bold">
                      {practice.tag}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#181614]">{practice.metric}</span>
                  </div>
                  <h3 className="font-['Instrument_Serif'] text-2xl text-[#181614] group-hover:text-[#B88746] transition-colors mb-2">
                    {practice.title}
                  </h3>
                  <div className="text-xs font-mono text-[#888277] mb-3">{practice.subtitle}</div>
                  <p className="text-xs sm:text-sm text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed mb-6">
                    {practice.desc}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E2DDD1]/60 flex items-center justify-between text-xs font-semibold text-[#181614] group-hover:text-[#B88746] transition-colors">
                  <span>Explore Practice Specification</span>
                  <ArrowUpRight className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Global Deployment Coordinates */}
      <section className="py-20 border-b border-[#E2DDD1]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-mono text-[#B88746] uppercase tracking-wider font-semibold">
              Global Deployment Network
            </span>
            <h2 className="font-['Instrument_Serif'] text-3xl sm:text-5xl text-[#181614] mt-2">
              Carrier Telephony Across 6 Global Centers
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {globalLocations.map((loc, idx) => (
              <Link
                key={idx}
                href={loc.href}
                className="p-6 rounded-2xl bg-white border border-[#E2DDD1] shadow-xs hover:border-[#B88746]/50 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#888277] mb-2">
                    <span>{loc.country}</span>
                    <span className="text-[#B88746] font-bold">{loc.did}</span>
                  </div>
                  <h3 className="font-['Instrument_Serif'] text-2xl text-[#181614] group-hover:text-[#B88746] transition-colors mb-2">
                    {loc.city}
                  </h3>
                  <p className="text-xs text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed">
                    {loc.focus}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-[#E2DDD1]/60 text-xs font-semibold text-[#181614] flex items-center justify-between">
                  <span>View Regional Topology</span>
                  <ArrowUpRight className="size-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Architectural Scorecard */}
      <section className="py-20 border-b border-[#E2DDD1] bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-mono text-[#B88746] uppercase tracking-wider font-semibold">
              Objective Industry Scorecard
            </span>
            <h2 className="font-['Instrument_Serif'] text-3xl sm:text-5xl text-[#181614] mt-2">
              Why DestiX AI Outperforms Alternative Models
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm font-['Plus_Jakarta_Sans'] border-collapse">
              <thead>
                <tr className="border-b border-[#E2DDD1] text-xs font-mono text-[#888277] uppercase">
                  <th className="py-4 pr-4">Evaluation Dimension</th>
                  <th className="py-4 px-4 text-[#B88746] font-bold">DestiX AI (Ayush Meena)</th>
                  <th className="py-4 px-4 text-[#55514B]">Legacy IT (Accenture, WPP)</th>
                  <th className="py-4 pl-4 text-[#888277]">Venture SaaS (11x, Bland)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DDD1]/60">
                {scorecard.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#F6F4EE]/50 transition-colors">
                    <td className="py-4 pr-4 font-semibold text-[#181614]">{row.dimension}</td>
                    <td className="py-4 px-4 font-medium text-[#181614] bg-[#B88746]/5 rounded-lg">
                      {row.destix}
                    </td>
                    <td className="py-4 px-4 text-[#55514B]">{row.legacy}</td>
                    <td className="py-4 pl-4 text-[#888277]">{row.saas}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 max-w-4xl mx-auto px-5 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-xs font-mono text-[#B88746] uppercase tracking-wider font-semibold">
            Frequently Asked Questions
          </span>
          <h2 className="font-['Instrument_Serif'] text-4xl sm:text-6xl text-[#181614] mt-2">
            Everything You Need to Know.
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-white border border-[#E2DDD1] overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  className="w-full p-6 sm:p-8 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-['Instrument_Serif'] text-2xl text-[#181614] hover:text-[#B88746] transition-colors">
                    {faq.q}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#F6F4EE] border border-[#E2DDD1] flex items-center justify-center shrink-0 text-[#181614]">
                    {isOpen ? <Minus className="w-4 h-4 text-[#B88746]" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>
                {isOpen && (
                  <div className="px-6 sm:px-8 pb-6 sm:pb-8 text-sm sm:text-base text-[#55514B] leading-relaxed border-t border-[#E2DDD1]/60 pt-4 font-['Plus_Jakarta_Sans']">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="max-w-6xl mx-auto px-5 sm:px-6 mb-20">
        <div className="p-8 sm:p-14 rounded-3xl bg-[#181614] text-[#F6F4EE] border border-[#33302B] text-center">
          <h2 className="font-['Instrument_Serif'] text-3xl sm:text-6xl text-white mb-4">
            Initialize Your Enterprise Engagement.
          </h2>
          <p className="text-sm sm:text-base text-[#BDBAA8] max-w-xl mx-auto mb-8 font-['Plus_Jakarta_Sans']">
            Book a 30-minute founder-led technical diagnostic with Principal Systems Architect Ayush Meena. If we cannot prove at least 5x ROI, we decline the project.
          </p>
          <button
            onClick={() => setBookingOpen(true)}
            className="px-8 py-4 rounded-full bg-[#B88746] hover:bg-[#D4A359] text-[#181614] font-semibold text-sm transition-all duration-300 shadow-lg cursor-pointer"
          >
            Schedule Diagnostic Session
          </button>
        </div>
      </div>

      <FinalDeploymentFooter onOpenBooking={() => setBookingOpen(true)} />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
