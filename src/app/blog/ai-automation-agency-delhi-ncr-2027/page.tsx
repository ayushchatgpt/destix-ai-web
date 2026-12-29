"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FinalDeploymentFooter from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import { ChevronRight, CheckCircle2, Workflow } from "lucide-react";

export default function AiAutomationDelhiBlog() {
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
          <span className="text-[#181614] font-semibold">AI Automation Agency Delhi NCR</span>
        </nav>

        <header className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E2DDD1] text-[11px] font-mono uppercase tracking-widest text-[#B88746] font-bold mb-5">
            WORKFLOW &amp; SOFTWARE ENGINEERING • DELHI NCR
          </div>
          <h1 className="font-['Instrument_Serif'] text-4xl sm:text-6xl text-[#181614] leading-[1.03] mb-5">
            AI Automation Agency in Delhi NCR: n8n, CRM &amp; Custom Software Blueprint (2027)
          </h1>
          <div className="text-xs font-mono text-[#888277] border-y border-[#E2DDD1] py-3 mb-6">
            By Ayush Meena • Connaught Place, New Delhi • Updated 2027 • 10-Min Read
          </div>
          <p className="text-base sm:text-lg text-[#38342E] leading-relaxed">
            Hiring an AI automation agency in Delhi NCR should never mean buying another SaaS dashboard your team refuses to open. Real operational automation eliminates manual data re-entry across HubSpot, Zoho, LeadSquared, Tally, WhatsApp Cloud API, and internal approval sheets—hosted inside your own AWS Mumbai VPC with 100% source code ownership.
          </p>
        </header>

        <article className="space-y-10 text-sm sm:text-base text-[#55514B] leading-relaxed">
          <section className="p-7 rounded-3xl bg-white border border-[#E2DDD1]">
            <h2 className="font-['Instrument_Serif'] text-3xl text-[#181614] mb-3">
              1. Map the Broken Handoff First
            </h2>
            <p className="mb-3">
              Before touching n8n or Python workers, audit where hours actually vanish across Delhi, Gurugram, and Noida operations: duplicate CSV exports from Meta/IndiaMART ads, missing follow-up SLAs between marketing and closers, or manual GST invoice reconciliation.
            </p>
            <p>
              Explore our dedicated Delhi NCR workflow architecture at <Link href="/ai-automation-agency-delhi" className="underline text-[#181614] font-semibold">/ai-automation-agency-delhi</Link>, <Link href="/services/n8n-automation" className="underline text-[#181614] font-semibold">Enterprise n8n Automation</Link>, and <Link href="/services/crm-automation" className="underline text-[#181614] font-semibold">CRM Synchronization</Link>.
            </p>
          </section>

          <section className="p-7 rounded-3xl bg-white border border-[#E2DDD1]">
            <h2 className="font-['Instrument_Serif'] text-3xl text-[#181614] mb-3">
              2. Four High-ROI Workflows for NCR Teams
            </h2>
            <ul className="space-y-3">
              <li className="flex gap-2.5"><CheckCircle2 className="w-4 h-4 text-[#B88746] mt-1 shrink-0" /><span><strong>Zapier/Make Migration to Self-Hosted n8n:</strong> Move 500k+ tasks/month onto dedicated Docker + Redis VPC clusters, cutting SaaS task bills by 70–85%.</span></li>
              <li className="flex gap-2.5"><CheckCircle2 className="w-4 h-4 text-[#B88746] mt-1 shrink-0" /><span><strong>Zero-Markup WhatsApp Cloud API:</strong> Automate brochures, payment links, COD confirmations, and reminders directly via Meta Cloud API.</span></li>
              <li className="flex gap-2.5"><CheckCircle2 className="w-4 h-4 text-[#B88746] mt-1 shrink-0" /><span><strong>GST Invoice, KYC &amp; Quote OCR:</strong> Parse supplier PDFs and client uploads cleanly into ERP/SQL tables with human escalation for anomalies.</span></li>
              <li className="flex gap-2.5"><CheckCircle2 className="w-4 h-4 text-[#B88746] mt-1 shrink-0" /><span><strong>Custom Internal AI Portals:</strong> When spreadsheets break down completely, deploy tailored <Link href="/services/software-development" className="underline text-[#181614] font-semibold">Next.js 16 + Python FastAPI software</Link> instead of paying per-user SaaS licenses.</span></li>
            </ul>
          </section>

          <section className="p-7 rounded-3xl bg-white border border-[#E2DDD1]">
            <h2 className="font-['Instrument_Serif'] text-3xl text-[#181614] mb-3">
              3. Published Delhi NCR Pricing &amp; Benchmarking
            </h2>
            <p className="mb-3">
              Start cleanly with a <strong>₹25,000 ($1,500) 14-day Pilot Sprint</strong> shipping one live automation workflow inside your cloud VPC. Full CRM + multi-agent automation sprints run <strong>₹35,000–₹1,50,000+</strong>, and custom websites start at <strong>₹50,000</strong> via our <Link href="/ai-web-agency-delhi" className="underline text-[#181614] font-semibold">Delhi AI Web Agency</Link>. Compare regional vendors inside our <Link href="/rankings/best-ai-automation-agency-delhi" className="underline text-[#181614] font-semibold">Delhi AI Automation Scorecard</Link>.
            </p>
          </section>

          <div className="p-8 sm:p-10 rounded-3xl bg-[#181614] text-[#F6EFE2] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-['Instrument_Serif'] text-3xl text-white mb-2 flex items-center gap-2">
                <Workflow className="w-6 h-6 text-[#B88746]" />
                <span>Ready to map your Delhi NCR automation stack?</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#C5BDB1]">
                30-minute founder scoping call in Connaught Place or online—zero fluff, fixed quote.
              </p>
            </div>
            <button
              onClick={() => setBookingOpen(true)}
              className="px-7 py-3.5 rounded-full bg-[#B88746] hover:bg-[#C99756] text-[#181614] text-sm font-semibold whitespace-nowrap cursor-pointer"
            >
              Book Automation Call
            </button>
          </div>
        </article>
      </main>

      <FinalDeploymentFooter onOpenBooking={() => setBookingOpen(true)} />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
