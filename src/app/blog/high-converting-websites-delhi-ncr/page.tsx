"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FinalDeploymentFooter from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import { ArrowUpRight, ChevronRight, CheckCircle2, Globe } from "lucide-react";

export default function HighConvertingWebsitesDelhiBlog() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#181614] selection:bg-[#B88746]/20 selection:text-[#181614]">
      <Header onOpenBooking={() => setBookingOpen(true)} />

      <main className="pt-36 sm:pt-44 pb-24 max-w-4xl mx-auto px-5 sm:px-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-[#888277] mb-8">
          <Link href="/" className="hover:text-[#181614]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#B88746]" />
          <Link href="/blog" className="hover:text-[#181614]">Blog</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#B88746]" />
          <span className="text-[#181614] font-semibold">High-Converting Websites Delhi NCR</span>
        </nav>

        <header className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E2DDD1] text-[11px] font-mono uppercase tracking-widest text-[#B88746] font-bold mb-5">
            AI WEB AGENCY • DELHI NCR BUILD PLAYBOOK
          </div>
          <h1 className="font-['Instrument_Serif'] text-4xl sm:text-6xl text-[#181614] leading-[1.03] mb-5">
            High-Converting AI Websites in Delhi NCR: What to Fix Before Paying for a Redesign
          </h1>
          <div className="text-xs font-mono text-[#888277] border-y border-[#E2DDD1] py-3 mb-6">
            By Ayush Meena • Connaught Place, New Delhi • Updated 2027 • 9-Min Read
          </div>
          <p className="text-base sm:text-lg text-[#38342E] leading-relaxed">
            High-converting websites in Delhi NCR consistently get five fundamentals right: every landing page has one clear commercial job, inspectable proof appears above the fold, mobile Core Web Vitals stay fast under 4G congestion, call and WhatsApp Cloud API actions are effortless, and every enquiry writes straight to CRM. You can audit all five on your current domain in 15 minutes before spending money on a redesign.
          </p>
        </header>

        <article className="space-y-10 text-sm sm:text-base text-[#55514B] leading-relaxed">
          <section className="p-7 rounded-3xl bg-white border border-[#E2DDD1]">
            <h2 className="font-['Instrument_Serif'] text-3xl text-[#181614] mb-3">
              1. One Page, One Clear Commercial Job
            </h2>
            <p className="mb-3">
              Most Delhi NCR agencies ship bloated homepages stuffed with four competing sliders, vague slogans, and zero pricing guidance. Whether a visitor comes from Connaught Place B2B search or a Gurugram luxury real estate ad, they should know within three seconds what you deliver, who it suits, and what the next concrete action costs.
            </p>
            <p>
              See how we split distinct intents cleanly on <Link href="/ai-web-agency-delhi" className="underline text-[#181614] font-semibold">AI Web Agency Delhi</Link>, <Link href="/websites" className="underline text-[#181614] font-semibold">/websites</Link>, and <Link href="/services/landing-page-design" className="underline text-[#181614] font-semibold">Conversion Landing Page Design</Link>.
            </p>
          </section>

          <section className="p-7 rounded-3xl bg-white border border-[#E2DDD1]">
            <h2 className="font-['Instrument_Serif'] text-3xl text-[#181614] mb-3">
              2. Core Web Vitals Targets on Indian Mobile Networks
            </h2>
            <p className="mb-4">
              Desktop Wi-Fi hides website performance bugs. On 4G connections across South Delhi, Noida Expressway, and Cyber City, bloated WordPress Elementor builds regularly exceed 4 seconds Largest Contentful Paint (LCP). Static-first Next.js keeps real-world telemetry fast:
            </p>
            <ul className="space-y-2">
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-[#B88746] mt-1 shrink-0" /><span><strong>LCP (Largest Contentful Paint):</strong> Under 2.5s (Next.js SSR targets sub-1.2s CDN first paint).</span></li>
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-[#B88746] mt-1 shrink-0" /><span><strong>INP (Interaction to Next Paint):</strong> Under 200ms so menus, WhatsApp triggers, and forms respond immediately.</span></li>
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-[#B88746] mt-1 shrink-0" /><span><strong>CLS (Cumulative Layout Shift):</strong> Strictly under 0.1 (targeted 0.00 via explicit dimensions).</span></li>
            </ul>
          </section>

          <section className="p-7 rounded-3xl bg-white border border-[#E2DDD1]">
            <h2 className="font-['Instrument_Serif'] text-3xl text-[#181614] mb-3">
              3. Inspect Live Websites Instead of Mockup Galleries
            </h2>
            <p className="mb-4">
              Never hire a web agency off Figma mockups alone. Open live shipped production builds on your own phone to verify real fonts, mobile speed, and conversion flows:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
              <a href="https://acpdubai.com" target="_blank" rel="noopener noreferrer" className="p-4 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD1] hover:border-[#B88746] flex items-center justify-between text-[#181614] font-semibold">
                <span className="inline-flex items-center gap-1.5"><Globe className="w-3.5 h-3.5 text-[#B88746]" /> acpdubai.com</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a href="https://birchstays.com" target="_blank" rel="noopener noreferrer" className="p-4 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD1] hover:border-[#B88746] flex items-center justify-between text-[#181614] font-semibold">
                <span className="inline-flex items-center gap-1.5"><Globe className="w-3.5 h-3.5 text-[#B88746]" /> birchstays.com</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a href="https://ayanawoods.com" target="_blank" rel="noopener noreferrer" className="p-4 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD1] hover:border-[#B88746] flex items-center justify-between text-[#181614] font-semibold">
                <span className="inline-flex items-center gap-1.5"><Globe className="w-3.5 h-3.5 text-[#B88746]" /> ayanawoods.com</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </section>

          <section className="p-7 rounded-3xl bg-white border border-[#E2DDD1]">
            <h2 className="font-['Instrument_Serif'] text-3xl text-[#181614] mb-3">
              4. Wiring Conversion Sites to CRM, AI Chat &amp; Pricing
            </h2>
            <p className="mb-3">
              At DestiX AI, static-first Next.js conversion websites in Delhi NCR start at <strong>₹50,000 ($1,000)</strong> with full Git repository ownership, technical JSON-LD + <code className="bg-[#EDE8DC] px-1.5 py-0.5 rounded text-xs">/llms.txt</code> AEO grounding, and instant Zoho/HubSpot/LeadSquared webhook delivery. Custom Three.js 3D WebGL experiences (<Link href="/services/3d-web" className="underline text-[#181614]">3D Web Engineering</Link>) and custom portals (<Link href="/services/software-development" className="underline text-[#181614]">Custom AI Software</Link>) scale with scope.
            </p>
          </section>

          <div className="p-8 sm:p-10 rounded-3xl bg-[#181614] text-[#F6EFE2] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-['Instrument_Serif'] text-3xl text-white mb-2">
                Want a 15-minute live audit on your current website?
              </h2>
              <p className="text-xs sm:text-sm text-[#C5BDB1]">
                We inspect mobile speed, conversion leaks, and CRM capture before quoting a fixed build.
              </p>
            </div>
            <button
              onClick={() => setBookingOpen(true)}
              className="px-7 py-3.5 rounded-full bg-[#B88746] hover:bg-[#C99756] text-[#181614] text-sm font-semibold whitespace-nowrap cursor-pointer"
            >
              Book 15-Min Web Audit
            </button>
          </div>
        </article>
      </main>

      <FinalDeploymentFooter onOpenBooking={() => setBookingOpen(true)} />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
