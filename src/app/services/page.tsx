"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FinalDeploymentFooter from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import {
  ArrowUpRight,
  ChevronRight,
  Workflow,
  Globe,
  Code2,
  PhoneCall,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const PILLARS = [
  {
    id: "automation",
    title: "AI Automation, n8n & CRM Pipelines",
    badge: "PILLAR 01 // WORKFLOWS",
    summary:
      "Replace manual spreadsheet handoffs and expensive Zapier/Make task bills with Dockerized n8n clusters, bidirectional CRM sync, and 0%-markup WhatsApp Cloud API flows inside your own VPC.",
    icon: Workflow,
    items: [
      {
        name: "AI Automation Agency in Delhi NCR",
        href: "/ai-automation-agency-delhi",
        note: "Flagship NCR hub: process mapping, n8n clusters, CRM & ERP flows from ₹25,000 pilot.",
      },
      {
        name: "Self-Hosted n8n Workflow Automation",
        href: "/services/n8n-automation",
        note: "Docker/K8s worker queues, Postgres dead-letter retries & Zapier/Make migrations.",
      },
      {
        name: "CRM Automation (HubSpot, Salesforce, Zoho)",
        href: "/services/crm-automation",
        note: "14-field webhook sync, LeadSquared routing, call summaries & calendar booking.",
      },
      {
        name: "WhatsApp Cloud API Automation (0% Markup)",
        href: "/services/whatsapp-automation",
        note: "Official Meta API bots, catalog flows, COD confirmation & instant brochure dispatch.",
      },
      {
        name: "Enterprise AI Operating System (AI OS)",
        href: "/services/ai-os",
        note: "Unified phone + WhatsApp + CRM + reporting layer under single code ownership.",
      },
      {
        name: "Lead Qualification & Speed-to-Lead",
        href: "/services/lead-qualification",
        note: "Instant Meta/Google Lead Ad triage in under 45 seconds before buyer intent drops.",
      },
      {
        name: "Appointment Booking Automation",
        href: "/services/appointment-booking-automation",
        note: "Real-time calendar slot negotiation, reminders, and rescheduling across time zones.",
      },
    ],
  },
  {
    id: "websites",
    title: "AI Web Agency & High-Converting Websites",
    badge: "PILLAR 02 // WEB & AEO",
    summary:
      "Static-first Next.js websites, custom 3D WebGL experiences, and conversion landing pages engineered with built-in AI lead capture, Core Web Vitals speed, and schema markup for Google & AI answers.",
    icon: Globe,
    items: [
      {
        name: "AI Web Agency & Website Design in Delhi NCR",
        href: "/ai-web-agency-delhi",
        note: "Next.js conversion builds from ₹50,000 / $1,000 backed by live inspectable sites.",
      },
      {
        name: "Websites Showcase & Architecture (/websites)",
        href: "/websites",
        note: "Inspect live production sites (acpdubai.com, birchstays.com, ayanawoods.com).",
      },
      {
        name: "3D WebGL & Three.js Flagships",
        href: "/services/3d-web",
        note: "60 FPS spatial storefronts for luxury real estate, architecture & hardware brands.",
      },
      {
        name: "High-Converting Landing Page Design",
        href: "/services/landing-page-design",
        note: "CRO-engineered campaign pages wired directly to WhatsApp, CRM & Speed-to-Lead.",
      },
      {
        name: "AI E-Commerce & Storefront Engineering",
        href: "/services/ecommerce-development",
        note: "Fast headless storefronts with catalog search, checkout recovery & COD triage.",
      },
      {
        name: "Technical SEO, AEO & GEO Engineering",
        href: "/aeo",
        note: "JSON-LD @graph entities, clean canonicals, /llms.txt & AI citation architecture.",
      },
    ],
  },
  {
    id: "software",
    title: "Custom AI Software, RAG & Agentic Systems",
    badge: "PILLAR 03 // CUSTOM SOFTWARE",
    summary:
      "Focused internal tools, customer portals, Python FastAPI backends, hybrid vector RAG systems, and compliance-first LLM deployments built when off-the-shelf SaaS hits a wall.",
    icon: Code2,
    items: [
      {
        name: "Custom AI Software Development",
        href: "/services/software-development",
        note: "Next.js 16 + Python FastAPI + PostgreSQL/pgvector internal tools, portals & APIs.",
      },
      {
        name: "Grounded Enterprise AI Chatbots",
        href: "/services/ai-chatbots",
        note: "Hybrid RAG assistants grounded in your verified pricing, SOPs, and inventory.",
      },
      {
        name: "Autonomous Multi-Agent Swarms",
        href: "/services/autonomous-agents",
        note: "Deterministic LangGraph workflows with tool permissions and audit trails.",
      },
      {
        name: "Enterprise RAG Implementation",
        href: "/services/enterprise-rag-implementation",
        note: "Document chunking, permissioned retrieval, citations & evaluation harnesses.",
      },
      {
        name: "Custom AI Agents for FinTech",
        href: "/services/custom-ai-agents-fintech",
        note: "KYC document verification, compliance logging & strict guardrails.",
      },
      {
        name: "HIPAA & GDPR Compliant LLM VPCs",
        href: "/services/hipaa-gdpr-compliant-llm",
        note: "Zero external model training retention; isolated EU/US/India VPC hosting.",
      },
      {
        name: "Strategic AI Architecture Consulting",
        href: "/services/ai-consulting",
        note: "Process audits, ROI modeling, build-vs-buy reviews & implementation roadmaps.",
      },
    ],
  },
  {
    id: "voice",
    title: "Sub-500ms AI Voice Agents & SIP Telephony",
    badge: "PILLAR 04 // TELEPHONY",
    summary:
      "Carrier-direct voice agents over +91 Tata/Airtel PRI, +44 BT, +1 STIR/SHAKEN, and +971 TDRA trunks engineered for sub-500ms response times and wholesale carrier billing.",
    icon: PhoneCall,
    items: [
      {
        name: "Flagship AI Voice Agents Hub",
        href: "/voice-agents",
        note: "WebRTC/SIP architecture, multilingual fluency, 14-field extraction & live studio.",
      },
      {
        name: "AI Voice Agent Engineering Service",
        href: "/services/voice-agents",
        note: "Silero VAD + Deepgram Nova-3 + Groq + Cartesia on raw carrier pass-through.",
      },
      {
        name: "24/7 AI Voice Receptionist",
        href: "/services/ai-receptionist",
        note: "Zero-hold inbound reception for clinics, luxury real estate & B2B service desks.",
      },
      {
        name: "Voice Studio & Interactive Console",
        href: "/studio",
        note: "Test real-time low-latency browser voice interaction before commissioning.",
      },
    ],
  },
];

export default function ServicesIndexPage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#181614] selection:bg-[#B88746]/20 selection:text-[#181614]">
      <Header onOpenBooking={() => setBookingOpen(true)} />

      <main className="pt-36 sm:pt-44 pb-24 max-w-6xl mx-auto px-5 sm:px-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-[#888277] mb-8">
          <Link href="/" className="hover:text-[#181614] transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#B88746]" />
          <span className="text-[#181614] font-semibold">Services</span>
        </nav>

        <header className="max-w-4xl mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DDD1] text-[11px] font-mono tracking-widest text-[#B88746] font-bold uppercase mb-6 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>FULL-STACK AI AUTOMATION, WEB &amp; VOICE DIRECTORY</span>
          </div>
          <h1 className="font-['Instrument_Serif'] text-5xl sm:text-7xl text-[#181614] leading-[0.96] mb-6">
            Everything we engineer—{" "}
            <span className="italic text-[#B88746]">and what each system owns.</span>
          </h1>
          <p className="text-base sm:text-lg text-[#55514B] leading-relaxed max-w-3xl mb-8">
            DestiX AI is a Connaught Place, New Delhi AI automation, custom web, and voice engineering agency serving India, UAE, UK, US, and Europe. Every build begins by mapping your operational bottlenecks, followed by fixed-scope engineering with 100% client source-code ownership inside your VPC.
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setBookingOpen(true)}
              className="px-7 py-3.5 rounded-full bg-[#181614] hover:bg-[#B88746] text-[#F6F4EE] text-sm font-semibold transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Book Process-Mapping Call</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <Link
              href="/ai-automation-agency-delhi"
              className="px-6 py-3.5 rounded-full bg-white border border-[#E2DDD1] hover:border-[#B88746] text-[#181614] text-sm font-semibold transition-colors"
            >
              Delhi Automation Hub &rarr;
            </Link>
            <Link
              href="/ai-web-agency-delhi"
              className="px-6 py-3.5 rounded-full bg-white border border-[#E2DDD1] hover:border-[#B88746] text-[#181614] text-sm font-semibold transition-colors"
            >
              Delhi Web Agency Hub &rarr;
            </Link>
            <Link
              href="/pricing"
              className="px-6 py-3.5 rounded-full bg-white border border-[#E2DDD1] hover:border-[#B88746] text-[#181614] text-sm font-semibold transition-colors"
            >
              Published Pricing &rarr;
            </Link>
          </div>
        </header>

        <section className="space-y-12 mb-20">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                className="p-8 sm:p-10 rounded-3xl bg-white border border-[#E2DDD1] shadow-xs"
              >
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-8 border-b border-[#E2DDD1]">
                  <div className="max-w-3xl">
                    <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#B88746] font-bold mb-2">
                      <Icon className="w-4 h-4" />
                      <span>{pillar.badge}</span>
                    </div>
                    <h2 className="font-['Instrument_Serif'] text-3xl sm:text-5xl text-[#181614] mb-2">
                      {pillar.title}
                    </h2>
                    <p className="text-sm sm:text-base text-[#55514B] leading-relaxed">
                      {pillar.summary}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {pillar.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group p-5 rounded-2xl bg-[#F6F4EE]/70 border border-[#E2DDD1] hover:border-[#B88746] hover:bg-white transition-all flex flex-col justify-between"
                    >
                      <div>
                        <h3 className="font-['Instrument_Serif'] text-2xl text-[#181614] group-hover:text-[#B88746] transition-colors mb-2 leading-tight">
                          {item.name}
                        </h3>
                        <p className="text-xs text-[#55514B] leading-relaxed mb-4">
                          {item.note}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-[#E2DDD1]/70 text-[11px] font-mono text-[#B88746] font-semibold">
                        <span>Inspect Scope</span>
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </section>

        {/* Global City Automation & Web Spokes */}
        <section className="mb-16 p-8 sm:p-10 rounded-3xl bg-white border border-[#E2DDD1] shadow-xs">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-8 border-b border-[#E2DDD1]">
            <div className="max-w-3xl">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#B88746] font-bold block mb-2">
                GLOBAL SPOKES // DEDICATED SERVICE LAYERS
              </span>
              <h2 className="font-['Instrument_Serif'] text-3xl sm:text-5xl text-[#181614] mb-2">
                Regional AI Automation &amp; AI Web Spokes
              </h2>
              <p className="text-sm sm:text-base text-[#55514B] leading-relaxed">
                Dedicated city hubs separating workflow automation, Next.js web builds, and local currency pricing across every operating region.
              </p>
            </div>
            <Link
              href="/locations"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#B88746] hover:text-[#181614] transition-colors whitespace-nowrap"
            >
              <span>Browse All 28 Markets</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            {[
              { city: "Delhi NCR (HQ)", auto: "/ai-automation-agency-delhi", web: "/ai-web-agency-delhi", main: "/delhi" },
              { city: "London, UK", auto: "/locations/london/ai-automation", web: "/locations/london/ai-web-agency", main: "/london" },
              { city: "Dubai, UAE", auto: "/locations/dubai/ai-automation", web: "/locations/dubai/ai-web-agency", main: "/dubai" },
              { city: "New York City", auto: "/locations/new-york/ai-automation", web: "/locations/new-york/ai-web-agency", main: "/new-york" },
              { city: "Texas (Austin • DFW • Houston)", auto: "/locations/texas/ai-automation", web: "/locations/texas/ai-web-agency", main: "/texas" },
              { city: "Miami & South Florida", auto: "/locations/miami/ai-automation", web: "/locations/miami/ai-web-agency", main: "/miami" },
              { city: "Los Angeles, CA", auto: "/locations/los-angeles/ai-automation", web: "/locations/los-angeles/ai-web-agency", main: "/los-angeles" },
              { city: "United Kingdom National", auto: "/locations/uk/ai-automation", web: "/locations/uk/ai-web-agency", main: "/uk" },
              { city: "United States National", auto: "/locations/us/ai-automation", web: "/locations/us/ai-web-agency", main: "/us" },
              { city: "Germany (Berlin • Frankfurt)", auto: "/locations/germany/ai-automation", web: "/locations/germany/ai-web-agency", main: "/germany" },
              { city: "Netherlands (Amsterdam)", auto: "/locations/netherlands/ai-automation", web: "/locations/netherlands/ai-web-agency", main: "/netherlands" },
              { city: "Paris & France", auto: "/locations/paris/ai-automation", web: "/locations/paris/ai-web-agency", main: "/paris" },
              { city: "Mumbai & MMR", auto: "/locations/mumbai/ai-automation", web: "/locations/mumbai/ai-web-agency", main: "/mumbai" },
              { city: "Bengaluru", auto: "/locations/bengaluru/ai-automation", web: "/locations/bengaluru/ai-web-agency", main: "/bengaluru" },
              { city: "Gurugram & Haryana", auto: "/locations/gurugram/ai-automation", web: "/locations/gurugram/ai-web-agency", main: "/gurugram" },
              { city: "Noida & UP", auto: "/locations/noida/ai-automation", web: "/locations/noida/ai-web-agency", main: "/noida" },
              { city: "Pune", auto: "/locations/pune/ai-automation", web: "/locations/pune/ai-web-agency", main: "/pune" },
              { city: "Hyderabad", auto: "/locations/hyderabad/ai-automation", web: "/locations/hyderabad/ai-web-agency", main: "/hyderabad" },
              { city: "Chennai", auto: "/locations/chennai/ai-automation", web: "/locations/chennai/ai-web-agency", main: "/chennai" },
              { city: "Gujarat (Ahmedabad • GIFT City)", auto: "/locations/gujarat/ai-automation", web: "/locations/gujarat/ai-web-agency", main: "/gujarat" },
              { city: "Pan-India National", auto: "/locations/india/ai-automation", web: "/locations/india/ai-web-agency", main: "/india" },
            ].map((row) => (
              <div key={row.city} className="p-4 rounded-2xl bg-[#F6F4EE]/80 border border-[#E2DDD1] flex flex-col justify-between gap-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm text-[#181614]">{row.city}</span>
                  <Link href={row.main} className="font-mono text-[11px] text-[#888277] hover:text-[#B88746]">
                    Overview &rarr;
                  </Link>
                </div>
                <div className="flex flex-wrap gap-2 font-mono text-[11px]">
                  <Link
                    href={row.auto}
                    className="px-2.5 py-1 rounded-full bg-white border border-[#E2DDD1] hover:border-[#B88746] text-[#181614] transition-colors"
                  >
                    AI Automation
                  </Link>
                  <Link
                    href={row.web}
                    className="px-2.5 py-1 rounded-full bg-white border border-[#E2DDD1] hover:border-[#B88746] text-[#181614] transition-colors"
                  >
                    AI Web Agency
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How We Scope & Transparent Pricing */}
        <section className="p-8 sm:p-12 rounded-3xl bg-[#181614] text-[#F6EFE2] border border-[#2D2824]">
          <div className="max-w-3xl mb-8">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#B88746] font-semibold block mb-2">
              HOW AN ENGAGEMENT STARTS
            </span>
            <h2 className="font-['Instrument_Serif'] text-3xl sm:text-5xl text-[#F6EFE2] mb-4">
              Process Mapping First. Fixed Build. 100% Client IP.
            </h2>
            <p className="text-sm sm:text-base text-[#C5BDB1] leading-relaxed">
              We do not force every business into the same AI bot. If your bottleneck is a slow WordPress site leaking Meta ad clicks, we fix the site and conversion path first. If the bottleneck is manual CRM entry or Zapier bloat, we automate n8n and APIs before adding voice.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs mb-8">
            <div className="p-6 rounded-2xl bg-[#221F1B] border border-[#332E29]">
              <div className="font-mono text-[#B88746] font-bold mb-2">01 // 14-DAY PILOT SPRINT</div>
              <div className="font-['Instrument_Serif'] text-2xl text-white mb-2">₹25,000 / $1,500</div>
              <p className="text-[#C5BDB1] leading-relaxed">
                Ship one production n8n workflow, WhatsApp Cloud API flow, or voice agent in your VPC with full code transfer.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#221F1B] border border-[#332E29]">
              <div className="font-mono text-[#B88746] font-bold mb-2">02 // CONVERSION WEBSITES</div>
              <div className="font-['Instrument_Serif'] text-2xl text-white mb-2">From ₹50,000 / $1,000</div>
              <p className="text-[#C5BDB1] leading-relaxed">
                Static-first Next.js service &amp; conversion websites with Core Web Vitals speed, JSON-LD schema, and WhatsApp/CRM capture.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#221F1B] border border-[#332E29]">
              <div className="font-mono text-[#B88746] font-bold mb-2">03 // FULL ENTERPRISE SYSTEMS</div>
              <div className="font-['Instrument_Serif'] text-2xl text-white mb-2">₹1,50,000 – ₹2,50,000+</div>
              <p className="text-[#C5BDB1] leading-relaxed">
                Multi-agent orchestration, custom FastAPI/Next.js internal tools, 3D WebGL experiences, and carrier-direct SIP telephony.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#C5BDB1]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#B88746]" /> Zero recurring SaaS seat tax
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#B88746]" /> Inspectable builds: acpdubai.com, birchstays.com, ayanawoods.com
            </span>
          </div>
        </section>
      </main>

      <FinalDeploymentFooter onOpenBooking={() => setBookingOpen(true)} />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
