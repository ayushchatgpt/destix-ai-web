"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FinalDeploymentFooter from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import {
  ArrowUpRight,
  ChevronRight,
  Globe,
  Gauge,
  CheckCircle2,
  Layers,
  Code2,
  MessageSquare,
  MapPin,
  Plus,
  Minus,
} from "lucide-react";

const LIVE_BUILDS = [
  {
    name: "ACP Dubai",
    url: "https://acpdubai.com",
    domain: "acpdubai.com",
    sector: "Luxury Real Estate Capital Advisory",
    desc: "Next.js App Router flagship built for prime off-plan investment corridors with multilingual inquiry routing.",
  },
  {
    name: "Birch Stays",
    url: "https://birchstays.com",
    domain: "birchstays.com",
    sector: "Boutique Hospitality Direct Reservations",
    desc: "Editorial direct-booking website designed to convert guests directly without paying high OTA commissions.",
  },
  {
    name: "Ayana Woods",
    url: "https://ayanawoods.com",
    domain: "ayanawoods.com",
    sector: "Nature Retreat & Mobile WhatsApp Capture",
    desc: "Fast mobile-first showcase paired with instant WhatsApp concierge handoff for family & weekend inquiries.",
  },
];

const FIVE_CHECKS = [
  "One clear commercial job per page—no diluted sliders hiding what you sell.",
  "Inspectable proof above the fold (live sites, latency benchmarks, clear scope).",
  "Sub-1.5s mobile load & zero layout shift so Delhi NCR 4G/5G ad clicks don't bounce.",
  "Impossible-to-miss Call, WhatsApp Cloud API, and Booking triggers.",
  "Every form/chat enquiry attributed and pushed straight into CRM + instant follow-up.",
];

const FAQS = [
  {
    q: "Do you use AI cleanly or dump unedited AI copy onto pages?",
    a: "AI accelerates architecture research, wireframe drafts, and schema generation, while senior engineers own every line of production Next.js code, performance trace, claim accuracy, and QA release.",
  },
  {
    q: "Why Next.js instead of WordPress or Elementor in Delhi NCR?",
    a: "Elementor and plugin-heavy WordPress themes routinely stall past 4 seconds on Indian mobile connections and break after plugin updates. Static-first Next.js ships clean SSR HTML, hits 95+ Lighthouse targets, and stays fast a year after handover.",
  },
  {
    q: "What is included in a ₹50,000+ Delhi NCR build?",
    a: "Custom responsive Next.js architecture, conversion copywriting hierarchy, technical SEO + JSON-LD @graph + /llms.txt, mobile click-to-call & WhatsApp CRM webhook wiring, and complete GitHub source code handover.",
  },
];

export default function AiWebAgencyDelhiPage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#181614] selection:bg-[#B88746]/20 selection:text-[#181614]">
      <Header onOpenBooking={() => setBookingOpen(true)} />

      <main className="pt-36 sm:pt-44 pb-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 mb-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-[#888277]">
            <Link href="/" className="hover:text-[#181614] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#B88746]" />
            <Link href="/websites" className="hover:text-[#181614] transition-colors">Websites</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#B88746]" />
            <span className="text-[#181614] font-semibold">AI Web Agency Delhi</span>
          </nav>
        </div>

        {/* Hero */}
        <section className="max-w-6xl mx-auto px-5 sm:px-6 pb-16">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DDD1] text-[11px] font-mono tracking-widest text-[#B88746] font-bold uppercase mb-6 shadow-2xs">
              <MapPin className="w-3.5 h-3.5" />
              <span>AI WEB AGENCY • CONNAUGHT PLACE, NEW DELHI &amp; NCR</span>
            </div>

            <h1 className="font-['Instrument_Serif'] text-5xl sm:text-7xl md:text-8xl text-[#181614] leading-[0.95] mb-6">
              AI Web Agency &amp; Custom Websites in{" "}
              <span className="italic text-[#B88746]">Delhi NCR.</span>
            </h1>

            <p className="text-base sm:text-xl text-[#55514B] leading-relaxed max-w-3xl mb-8">
              Plenty of websites look impressive on launch day and turn slow after three plugins and an ad tracker get added. DestiX AI engineers static-first Next.js websites, interactive 3D WebGL experiences, grounded AI assistants, and direct WhatsApp + CRM conversion funnels from our Connaught Place, New Delhi studio—built to stay fast and earn qualified enquiries.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setBookingOpen(true)}
                className="px-8 py-4 rounded-full bg-[#181614] hover:bg-[#B88746] text-[#F6F4EE] font-semibold text-sm transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Book 15-Min Website Scope Call</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <a
                href="tel:+918319699748"
                className="px-7 py-4 rounded-full bg-white border border-[#E2DDD1] hover:border-[#B88746] text-[#181614] font-semibold text-sm transition-colors"
              >
                Call +91 83196 99748
              </a>
              <Link
                href="/ai-automation-agency-delhi"
                className="px-6 py-4 rounded-full bg-transparent hover:bg-black/5 text-[#55514B] hover:text-[#181614] text-sm font-semibold transition-colors"
              >
                Need n8n / CRM Automation? &rarr;
              </Link>
            </div>
          </div>

          <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-[#EDE8DC]/75 border border-[#B88746]/40">
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#8F6426] font-bold mb-2">
              TRANSPARENT DELHI NCR PRICING // ZERO VENDOR LOCK-IN
            </div>
            <p className="text-sm sm:text-base text-[#38342E] leading-relaxed">
              <strong>Starting Ranges:</strong> High-converting Next.js service &amp; B2B conversion websites start at <strong>₹50,000 ($1,000)</strong>. AI-integrated platforms with custom RAG chat, WhatsApp Cloud API, and HubSpot/Zoho/n8n sync start at <strong>₹85,000–₹1,75,000</strong>. Interactive Three.js 3D WebGL &amp; custom client portals range <strong>₹1,50,000–₹3,50,000+</strong> with full GitHub code ownership.
            </p>
          </div>
        </section>

        {/* Inspectable Live Proof */}
        <section className="py-16 bg-white border-y border-[#E2DDD1]">
          <div className="max-w-6xl mx-auto px-5 sm:px-6">
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-mono text-[#B88746] uppercase tracking-wider font-semibold">
                INSPECTABLE LIVE CLIENT WORK
              </span>
              <h2 className="font-['Instrument_Serif'] text-3xl sm:text-5xl text-[#181614] mt-2">
                Open live production sites—not mockup screenshots.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {LIVE_BUILDS.map((b) => (
                <a
                  key={b.domain}
                  href={b.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-7 rounded-3xl bg-[#F6F4EE]/70 border border-[#E2DDD1] hover:border-[#B88746] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#B88746] font-bold mb-2">
                      {b.sector}
                    </div>
                    <h3 className="font-['Instrument_Serif'] text-3xl text-[#181614] group-hover:text-[#B88746] transition-colors mb-2">
                      {b.name}
                    </h3>
                    <p className="text-sm text-[#55514B] leading-relaxed mb-5">
                      {b.desc}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-[#E2DDD1] text-xs font-mono text-[#181614] font-semibold">
                    <span className="inline-flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-[#B88746]" />
                      {b.domain}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#B88746]" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 15-Min Conversion Checklist + Specialized Sub-Services */}
        <section className="py-16 max-w-6xl mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 p-8 rounded-3xl bg-white border border-[#E2DDD1]">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#B88746] font-bold mb-2">
                <Gauge className="w-4 h-4" />
                <span>5 CHECKS BEFORE ANY DELHI REDESIGN</span>
              </div>
              <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614] mb-5">
                What Actually Converts Paid &amp; Organic Traffic
              </h2>
              <ul className="space-y-3.5 text-sm text-[#55514B]">
                {FIVE_CHECKS.map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#B88746] mt-1 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 p-8 rounded-3xl bg-[#181614] text-[#F6EFE2]">
              <div className="text-xs font-mono uppercase tracking-wider text-[#B88746] font-bold mb-3">
                SPECIALIZED WEB &amp; SOFTWARE SERVICES
              </div>
              <div className="space-y-3 text-xs font-mono">
                <Link href="/websites" className="flex items-center justify-between p-3 rounded-xl bg-[#221F1B] border border-[#332E29] hover:border-[#B88746] transition-colors">
                  <span className="inline-flex items-center gap-2"><Layers className="w-3.5 h-3.5 text-[#B88746]" /> Websites &amp; 3D Architecture Showcase</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B88746]" />
                </Link>
                <Link href="/services/3d-web" className="flex items-center justify-between p-3 rounded-xl bg-[#221F1B] border border-[#332E29] hover:border-[#B88746] transition-colors">
                  <span>3D WebGL &amp; Interactive Three.js</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B88746]" />
                </Link>
                <Link href="/services/landing-page-design" className="flex items-center justify-between p-3 rounded-xl bg-[#221F1B] border border-[#332E29] hover:border-[#B88746] transition-colors">
                  <span>High-Converting AI Landing Pages</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B88746]" />
                </Link>
                <Link href="/services/ecommerce-development" className="flex items-center justify-between p-3 rounded-xl bg-[#221F1B] border border-[#332E29] hover:border-[#B88746] transition-colors">
                  <span>AI E-Commerce &amp; Storefronts</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B88746]" />
                </Link>
                <Link href="/services/software-development" className="flex items-center justify-between p-3 rounded-xl bg-[#221F1B] border border-[#332E29] hover:border-[#B88746] transition-colors">
                  <span className="inline-flex items-center gap-2"><Code2 className="w-3.5 h-3.5 text-[#B88746]" /> Custom AI Software &amp; Portals</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B88746]" />
                </Link>
                <Link href="/blog/high-converting-websites-delhi-ncr" className="flex items-center justify-between p-3 rounded-xl bg-[#221F1B] border border-[#332E29] hover:border-[#B88746] transition-colors">
                  <span className="inline-flex items-center gap-2"><MessageSquare className="w-3.5 h-3.5 text-[#B88746]" /> Guide: Delhi Websites 15-Min Audit</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B88746]" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="max-w-4xl mx-auto px-5 sm:px-6 pt-4">
          <h2 className="font-['Instrument_Serif'] text-3xl sm:text-5xl text-[#181614] mb-8 text-center">
            AI Web Agency Questions
          </h2>
          <div className="space-y-4">
            {FAQS.map((f, i) => {
              const isOpen = openIdx === i;
              return (
                <div key={f.q} className="rounded-2xl bg-white border border-[#E2DDD1] overflow-hidden">
                  <button
                    onClick={() => setOpenIdx(isOpen ? null : i)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-['Instrument_Serif'] text-2xl text-[#181614]">{f.q}</span>
                    {isOpen ? <Minus className="w-4 h-4 text-[#B88746] shrink-0" /> : <Plus className="w-4 h-4 shrink-0" />}
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm text-[#55514B] leading-relaxed border-t border-[#E2DDD1]/60 pt-4">
                      {f.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <FinalDeploymentFooter onOpenBooking={() => setBookingOpen(true)} />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
