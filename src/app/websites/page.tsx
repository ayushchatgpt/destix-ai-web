"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FinalDeploymentFooter from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import { ArrowUpRight, Globe, Layers, Sparkles, ShieldCheck, Zap, Gauge } from "lucide-react";

export default function WebsitesPage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  const projects = [
    {
      num: "01",
      title: "ACP Dubai — Luxury Real Estate Capital Advisory (Live Build)",
      location: "Dubai, UAE • Serving Private Investors & Institutions",
      category: "Next.js App Router Flagship & Investor Routing",
      desc: "Live production website engineered at acpdubai.com for Dubai off-plan real estate capital advisory—pairing Swiss editorial typography, fast SSR mobile performance, curated development dossiers, and multilingual investor lead routing to senior advisors.",
      stats: [
        { label: "Live Domain", val: "acpdubai.com" },
        { label: "Architecture", val: "Next.js SSR" },
        { label: "Core Web Vitals", val: "Sub-1.2s LCP" },
      ],
      tags: ["Next.js App Router", "Dubai Real Estate", "Investor Routing", "Technical AEO"],
      url: "https://acpdubai.com",
      domain: "acpdubai.com",
    },
    {
      num: "02",
      title: "Birch Stays — Boutique Hospitality Direct Bookings (Live Build)",
      location: "India • Curated Estates & Hospitality",
      category: "Direct Reservation Platform & Conversion UI",
      desc: "Live direct-reservation storefront built at birchstays.com to showcase curated stays cleanly, load rapidly on 4G/5G mobile devices, and route guest enquiries directly to hospitality teams without heavy aggregator commission leakage.",
      stats: [
        { label: "Live Domain", val: "birchstays.com" },
        { label: "Booking Path", val: "Direct Funnel" },
        { label: "Layout Stability", val: "0.00 CLS" },
      ],
      tags: ["Next.js SSR", "Direct Reservations", "Mobile Conversion", "WhatsApp Handoff"],
      url: "https://birchstays.com",
      domain: "birchstays.com",
    },
    {
      num: "03",
      title: "Ayana Woods — Retreat & Mobile WhatsApp Capture (Live Build)",
      location: "India • Boutique Retreats & Eco-Luxury",
      category: "Visual Editorial Web Build & WhatsApp Lead Capture",
      desc: "Live web experience at ayanawoods.com built with mobile-first editorial pacing and direct WhatsApp booking handoff so weekend retreat visitors move from discovery to confirmed conversation in seconds.",
      stats: [
        { label: "Live Domain", val: "ayanawoods.com" },
        { label: "Lead Capture", val: "WhatsApp Flow" },
        { label: "Code Ownership", val: "100% Client IP" },
      ],
      tags: ["Custom Frontend", "Mobile-First UI", "WhatsApp Capture", "Clean Markup"],
      url: "https://ayanawoods.com",
      domain: "ayanawoods.com",
    },
    {
      num: "04",
      title: "Enterprise Real Estate & 3D WebGL Spatial Builds (NDA Casefiles)",
      location: "Delhi NCR, Dubai & Global",
      category: "Three.js WebGL + n8n + Voice Concierge Systems",
      desc: "Private enterprise builds combining custom Next.js storefronts, 60 FPS Three.js WebGL spatial walkthroughs, bidirectional CRM synchronization, and sub-500ms multilingual voice qualification.",
      stats: [
        { label: "Pipeline Impact", val: "AED 85M+" },
        { label: "WebGL Target", val: "60 FPS" },
        { label: "Response SLA", val: "< 45s Dial" },
      ],
      tags: ["Three.js WebGL", "CRM Integration", "AI Voice Bridge", "Private VPC"],
      url: "/case-studies",
      domain: "Explore Full Case Studies",
    },
  ];

  return (
    <main className="min-h-screen bg-[#F6F4EE] text-[#181614] selection:bg-[#B88746]/20 selection:text-[#181614]">
      <Header onOpenBooking={() => setBookingOpen(true)} />

      {/* Hero Section */}
      <section className="pt-36 sm:pt-44 pb-20 sm:pb-28 bg-architectural-grid border-b border-[#E2DDD1]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDE8DC] border border-[#E2DDD1] text-[11px] font-['JetBrains_Mono'] tracking-[0.2em] text-[#55514B] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B88746] animate-beacon" />
              AI WEB AGENCY &amp; NEXT.JS ARCHITECTURE
            </div>

            <h1 className="font-['Instrument_Serif'] text-5xl sm:text-7xl md:text-8xl leading-[0.96] text-[#181614] mb-8">
              AI Web Engineering that earns{" "}
              <span className="italic text-[#B88746]">the next enquiry.</span>
            </h1>

            <p className="text-base sm:text-xl text-[#55514B] leading-relaxed mb-8 font-normal">
              Template WordPress sites go slow after a few plugins and leak ad clicks. DestiX AI engineers static-first Next.js websites (from ₹50,000 / $1,000), interactive Three.js 3D experiences, embedded WhatsApp &amp; AI chat capture, and CRM webhooks—with full source code ownership.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setBookingOpen(true)}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#181614] hover:bg-[#B88746] text-[#F6F4EE] font-semibold text-sm tracking-tight transition-all duration-300 shadow-sm cursor-pointer"
              >
                <span>Commission a Website Build</span>
                <ArrowUpRight className="w-4 h-4 text-[#F6F4EE]" />
              </button>
              <Link
                href="/ai-web-agency-delhi"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-white border border-[#E2DDD1] hover:border-[#B88746] text-[#181614] text-sm font-semibold transition-colors"
              >
                <span>Delhi NCR AI Web Agency</span>
                <ArrowUpRight className="w-4 h-4 text-[#B88746]" />
              </Link>
              <Link
                href="/services/software-development"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-transparent hover:bg-black/5 text-[#55514B] hover:text-[#181614] text-sm font-semibold transition-colors"
              >
                <span>Custom AI Software &rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Standards Strip */}
      <section className="py-6 bg-[#131210] text-[#F6EFE2] border-b border-[#25221F]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 flex flex-wrap items-center justify-between gap-4 text-xs font-['JetBrains_Mono'] text-[#A89F93]">
          <div className="flex items-center gap-2">
            <Gauge className="w-4 h-4 text-[#B88746]" />
            <span>95+ GOOGLE PAGESPEED</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#B88746]" />
            <span>SUB-1.2S GLOBAL CDN LOAD</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#B88746]" />
            <span>ZERO VULNERABLE PLUGINS</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#B88746]" />
            <span>100% BESPOKE NEXT.JS &amp; THREE.JS</span>
          </div>
        </div>
      </section>

      {/* The Philosophy Section */}
      <section className="py-24 sm:py-32 bg-white border-b border-[#E2DDD1]">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <div className="text-[11px] font-['JetBrains_Mono'] tracking-[0.2em] text-[#B88746] uppercase font-bold mb-4">
            THE ARCHITECTURAL PHILOSOPHY
          </div>
          <h2 className="font-['Instrument_Serif'] text-4xl sm:text-6xl text-[#181614] leading-[1.0] mb-8">
            Why WordPress templates destroy{" "}
            <span className="italic text-[#B88746]">buyer trust.</span>
          </h2>

          <div className="space-y-6 text-base sm:text-lg text-[#55514B] leading-relaxed font-normal">
            <p>
              When an affluent buyer explores a ₹5 Crore villa or a ₹50,000 cosmetic medical procedure, they evaluate the digital interface within three seconds. Clunky page builders, slow plugins, layout shifts, and cookie-cutter designs signal an amateur organization.
            </p>
            <p>
              DestiX AI treats your website as high-value physical real estate. We engineer sub-second page performance, spatial 3D interactive model viewers, Swiss editorial typography, and seamless phone integration that converts curiosity browsers into committed private appointments.
            </p>
          </div>
        </div>
      </section>

      {/* Featured In-Depth Case Studies */}
      <section className="py-24 sm:py-32 bg-[#F6F4EE] border-b border-[#E2DDD1]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <div className="max-w-3xl mb-16 sm:mb-20">
            <div className="text-[11px] font-['JetBrains_Mono'] tracking-[0.2em] text-[#B88746] uppercase font-bold mb-3">
              PRODUCTION CASEFILES
            </div>
            <h2 className="font-['Instrument_Serif'] text-4xl sm:text-6xl text-[#181614] leading-[1.0] mb-6">
              Selected digital{" "}
              <span className="italic text-[#B88746]">architectures.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#55514B] leading-relaxed font-normal">
              Explore our live production storefronts engineered with Next.js App Router, Three.js, and GSAP motion.
            </p>
          </div>

          <div className="space-y-12">
            {projects.map((p) => (
              <div
                key={p.num}
                className="rounded-3xl bg-white border border-[#E2DDD1] p-8 sm:p-12 hover:border-[#B88746]/50 transition-all duration-300 shadow-sm hover:shadow-lg"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="font-['JetBrains_Mono'] text-xs font-bold text-[#B88746] px-2.5 py-1 rounded bg-[#EDE8DC] border border-[#E2DDD1]">
                        CASEFILE {p.num}
                      </span>
                      <span className="text-xs font-['JetBrains_Mono'] text-[#888277]">
                        {p.location}
                      </span>
                    </div>

                    <h3 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614] mb-2 leading-tight">
                      {p.title}
                    </h3>
                    <div className="text-xs font-['Plus_Jakarta_Sans'] font-semibold text-[#888277] uppercase tracking-wider mb-4">
                      {p.category}
                    </div>

                    <p className="text-sm sm:text-base text-[#55514B] leading-relaxed mb-6 font-normal">
                      {p.desc}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-8">
                      {p.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-full bg-[#F6F4EE] border border-[#E2DDD1] text-[11px] font-['JetBrains_Mono'] text-[#55514B]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor-text="VISIT"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#181614] hover:bg-[#B88746] text-[#F6F4EE] text-xs font-semibold tracking-tight transition-all duration-300 shadow-xs group"
                    >
                      <Globe className="w-3.5 h-3.5 text-[#B88746] group-hover:text-[#F6F4EE]" />
                      <span>Inspect Live: {p.domain}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#F6F4EE] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                  </div>

                  <div className="lg:col-span-5 bg-[#F6F4EE] rounded-2xl border border-[#E2DDD1] p-6 sm:p-8 flex flex-col justify-between h-full">
                    <div>
                      <div className="text-[11px] font-['JetBrains_Mono'] tracking-widest text-[#888277] uppercase mb-6 flex items-center justify-between pb-3 border-b border-[#E2DDD1]">
                        <span>PERFORMANCE AUDIT</span>
                        <Sparkles className="w-3.5 h-3.5 text-[#B88746]" />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        {p.stats.map((s, idx) => (
                          <div key={idx} className="space-y-1">
                            <div className="font-['Instrument_Serif'] text-3xl font-bold text-[#181614]">
                              {s.val}
                            </div>
                            <div className="text-[11px] text-[#888277] font-['JetBrains_Mono'] leading-tight">
                              {s.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-[#E2DDD1] flex items-center justify-between text-xs text-[#888277] font-['JetBrains_Mono']">
                      <span>STACK: THREE.JS &amp; NEXT.JS</span>
                      <span className="text-[#B88746] font-semibold">100% BESPOKE</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalDeploymentFooter onOpenBooking={() => setBookingOpen(true)} />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </main>
  );
}
