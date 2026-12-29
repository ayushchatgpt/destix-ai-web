"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FinalDeploymentFooter from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import { GuidePageData } from "@/data/guides/types";
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Sparkles,
  Terminal,
  Award,
} from "lucide-react";

export default function GuideDetailView({ data }: { data: GuidePageData }) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#181614] selection:bg-[#B88746]/20 selection:text-[#181614]">
      <Header onOpenBooking={() => setBookingOpen(true)} />

      <main className="pt-32 sm:pt-40 pb-24 max-w-4xl mx-auto px-5 sm:px-6">
        {/* Breadcrumb */}
        <nav className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#888277] mb-6">
          <Link href="/" className="hover:text-[#B88746] transition-colors">DestiX AI</Link>
          <ChevronRight className="size-3.5 text-[#B88746]" />
          <Link href="/guides" className="hover:text-[#B88746] transition-colors">Guides</Link>
          <ChevronRight className="size-3.5 text-[#B88746]" />
          <span className="text-[#B88746] font-semibold">{data.categoryLabel}</span>
        </nav>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DDD1] text-[11px] font-mono tracking-widest text-[#B88746] mb-6 shadow-xs uppercase">
          <BookOpen className="size-3.5 text-[#B88746]" />
          <span>{data.badge}</span>
        </div>

        <h1 className="font-['Instrument_Serif'] text-4xl sm:text-5xl md:text-6xl text-[#181614] leading-[1.04] mb-6">
          {data.h1}
        </h1>

        <p className="text-base sm:text-lg text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed mb-6">
          {data.subtitle}
        </p>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#888277] pb-8 border-b border-[#E2DDD1]">
          <span>By Ayush Meena, Principal AI Systems Architect</span>
          <span>&bull;</span>
          <span>2027 Production Edition</span>
          <span>&bull;</span>
          <span>{data.readTime}</span>
          <span>&bull;</span>
          <a href="https://doi.org/10.5281/zenodo.25707755" target="_blank" rel="noopener noreferrer" className="text-[#B88746] hover:underline">
            DOI: 10.5281/zenodo.25707755
          </a>
        </div>

        {/* Key Stats Bar */}
        <div className="my-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {data.keyStats.map((stat) => (
            <div key={stat.label} className="p-4 rounded-2xl bg-white border border-[#E2DDD1] shadow-xs">
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#888277] mb-1">
                {stat.label}
              </div>
              <div className="text-sm sm:text-base font-mono font-bold text-[#181614]">
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* AEO Direct Answer Box */}
        <section className="mb-12 p-6 sm:p-8 rounded-3xl bg-[#EDE8DC]/75 border border-[#B88746]/40 aeo-direct-answer shadow-xs">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B88746] uppercase tracking-wider mb-2">
            <Sparkles className="size-4" />
            <span>Direct Technical Summary</span>
          </div>
          <p className="text-sm sm:text-base text-[#38342E] font-['Plus_Jakarta_Sans'] leading-relaxed">
            {data.directAnswer}
          </p>
        </section>

        {/* Deep Architectural Sections */}
        <div className="space-y-12 mb-14">
          {data.sections.map((sec, idx) => (
            <section key={idx} className="space-y-4">
              <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614] leading-tight">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-sm sm:text-base text-[#38342E] font-['Plus_Jakarta_Sans'] leading-relaxed">
                  {p}
                </p>
              ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="space-y-2.5 pt-2">
                  {sec.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 text-sm text-[#38342E] font-['Plus_Jakarta_Sans']">
                      <CheckCircle2 className="size-4 text-[#B88746] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              {sec.codeOrFormula && (
                <div className="mt-4 p-4 sm:p-5 rounded-2xl bg-[#181614] text-[#F6EFE2] font-mono text-xs sm:text-sm overflow-x-auto border border-[#2D2824]">
                  <div className="flex items-center gap-2 text-[10px] text-[#B88746] uppercase mb-2">
                    <Terminal className="size-3.5" /> Reference Blueprint / Formula
                  </div>
                  <pre className="whitespace-pre-wrap">{sec.codeOrFormula}</pre>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Comparison Table */}
        <section className="mb-14">
          <h2 className="font-['Instrument_Serif'] text-3xl text-[#181614] mb-4">
            {data.comparisonTable.caption}
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-[#E2DDD1] bg-white shadow-xs">
            <table className="w-full text-left border-collapse text-xs sm:text-sm font-['Plus_Jakarta_Sans']">
              <thead>
                <tr className="bg-[#FAF8F5] border-b border-[#E2DDD1] font-mono text-[11px] uppercase tracking-wider text-[#888277]">
                  {data.comparisonTable.headers.map((h) => (
                    <th key={h} className="py-3.5 px-4">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DDD1]">
                {data.comparisonTable.rows.map((row, rIdx) => (
                  <tr key={rIdx} className={rIdx === 0 ? "bg-[#FAF6EE]" : "hover:bg-[#FAF8F5]"}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className={`py-3.5 px-4 ${cIdx === 0 ? "font-semibold text-[#181614]" : "text-[#55514B]"}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Actionable Implementation Checklist */}
        <section className="mb-14 p-7 sm:p-9 rounded-3xl bg-white border border-[#E2DDD1] shadow-xs">
          <h2 className="font-['Instrument_Serif'] text-3xl text-[#181614] mb-4">
            {data.checklistTitle}
          </h2>
          <ol className="space-y-3 text-sm sm:text-base text-[#38342E] font-['Plus_Jakarta_Sans']">
            {data.checklist.map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="font-mono text-xs font-bold text-[#B88746] bg-[#B88746]/10 px-2.5 py-1 rounded-full shrink-0 mt-0.5">
                  0{i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* 2027 Practical Production Depth: Failure Modes, Worked Economics & 60-Second Fit Check */}
        <section className="mb-14 space-y-10">
          <div className="p-7 sm:p-9 rounded-3xl bg-white border border-[#E2DDD1] shadow-xs">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#B88746] font-semibold block mb-2">
              PRODUCTION FIELD NOTES // 2027 EDITION
            </span>
            <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614] mb-4">
              Five Real-World Failure Modes That Break Most Deployments (And How We Engineer Around Them)
            </h2>
            <p className="text-sm sm:text-base text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed mb-6">
              Demo videos look effortless, yet 70%+ of initial agency builds stall inside the first 60 days when real customers, noisy networks, or simultaneous CRM spikes hit. Here are the exact five operational gaps we resolve before shipping:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-[#38342E]">
              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E2DDD1]">
                <strong className="text-[#181614] block mb-1">1. Latency &amp; Relay Proxy Drag</strong>
                Routing Indian, UK, UAE, or EU traffic through bundled US SaaS wrappers adds 800ms–1,600ms of network hops. Hosting STT, LLM, TTS, and self-hosted n8n workers inside regional AWS/GCP VPCs keeps round-trip responsiveness fast (435ms P50 on voice; &lt;800ms on RAG/webhooks).
              </div>
              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E2DDD1]">
                <strong className="text-[#181614] block mb-1">2. Silent Webhook Drops &amp; Duplicate CRM Leads</strong>
                Flat Zapier/Make zaps drop leads whenever HubSpot, Zoho, or LeadSquared rate-limits burst campaigns. Redis-backed n8n queues + idempotency keys + Postgres dead-letter alerts prevent zero-lead losses.
              </div>
              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E2DDD1]">
                <strong className="text-[#181614] block mb-1">3. Unpredictable Per-Step SaaS Bills</strong>
                As soon as a business scales past 50,000 monthly tasks or 10,000 voice minutes, per-minute and per-task agency markups double or triple operating overhead. Wholesale pass-through telecom + owned Docker VPC nodes lock predictable margins.
              </div>
              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E2DDD1]">
                <strong className="text-[#181614] block mb-1">4. Multilingual &amp; Real-Buyer Phrasing Breakdown</strong>
                Textbook prompts fail when callers mix Hinglish, Marathi, Gulf Arabic, or rapid interruptions. We validate systems on live code-switched audio, domain jargon, and noisy mobile PSTN trunks rather than scripted quiet-room tests.
              </div>
              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E2DDD1] md:col-span-2">
                <strong className="text-[#181614] block mb-1">5. Compliance &amp; Code Ownership Lock-In</strong>
                Running outbound calls without TRAI 140/160 DLT headers (India), TPS/Ofcom controls (UK), TCPA logs (US), or UWG § 7 / EU AI Act Art. 50 disclosures exposes businesses to carrier blocks and fines. Every DestiX AI system enforces regional compliance rails and transfers 100% source code and workflow JSONs to your GitHub and VPC.
              </div>
            </div>
          </div>

          <div className="p-7 sm:p-9 rounded-3xl bg-white border border-[#E2DDD1] shadow-xs">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#B88746] font-semibold block mb-2">
              TRANSPARENT 2027 UNIT ECONOMICS &amp; ROLLOUT TIMELINE
            </span>
            <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614] mb-4">
              What Implementation Actually Costs &amp; The 60-Second Fit Check
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-[#38342E] mb-6">
              <div className="p-5 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD1] space-y-2.5">
                <strong className="text-[#181614] text-sm block">Worked 2027 Cost Breakdown</strong>
                <p><strong>Pilot Sprint (14 Days):</strong> ₹25,000 / $1,500 one-time for one live workflow, chatbot, or voice pipeline (100% credited toward full rollout).</p>
                <p><strong>Growth Systems &amp; Retainers:</strong> ₹25,000 – ₹60,000/mo ($1,800 – $3,800/mo) for continuous tuning, CRM orchestration &amp; WhatsApp automation.</p>
                <p><strong>Raw Pass-Through Usage:</strong> ₹3.50–₹5.50/min (India), ~$0.065/min (US), £0.045–£0.065/min (UK), €0.035–€0.049/min (EU), and 0% Meta WhatsApp Cloud API markup.</p>
              </div>
              <div className="p-5 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD1] space-y-2.5">
                <strong className="text-[#181614] text-sm block">60-Second Buyer Fit Check</strong>
                <p><strong>You ARE a strong fit if:</strong> Your team misses leads after hours, takes &gt;5 minutes to call ad prospects, wastes hours on manual CRM entry, or wants 100% owned code in your cloud VPC.</p>
                <p><strong>Do NOT deploy yet if:</strong> You handle fewer than 100 inquiries/month, have zero CRM/calendar workflow, or want unconsented spam cold-blast dialing (which we strictly decline).</p>
              </div>
            </div>
            <div className="pt-5 border-t border-[#E2DDD1] flex flex-wrap gap-3 text-xs font-mono">
              <Link href="/services/n8n-automation" className="px-3.5 py-2 rounded-full bg-[#FAF8F5] border border-[#E2DDD1] hover:border-[#B88746] text-[#181614]">n8n Workflow Automation &rarr;</Link>
              <Link href="/services/whatsapp-automation" className="px-3.5 py-2 rounded-full bg-[#FAF8F5] border border-[#E2DDD1] hover:border-[#B88746] text-[#181614]">WhatsApp Cloud API &rarr;</Link>
              <Link href="/services/crm-automation" className="px-3.5 py-2 rounded-full bg-[#FAF8F5] border border-[#E2DDD1] hover:border-[#B88746] text-[#181614]">CRM Sync Pipelines &rarr;</Link>
              <Link href="/voice-agents" className="px-3.5 py-2 rounded-full bg-[#FAF8F5] border border-[#E2DDD1] hover:border-[#B88746] text-[#181614]">435ms AI Voice Agents &rarr;</Link>
              <Link href="/aeo" className="px-3.5 py-2 rounded-full bg-[#FAF8F5] border border-[#E2DDD1] hover:border-[#B88746] text-[#181614]">Technical AEO &amp; GEO &rarr;</Link>
              <Link href="/studio" className="px-3.5 py-2 rounded-full bg-[#181614] text-[#F6EFE2] hover:bg-[#B88746] hover:text-[#181614]">Test Live Voice Studio &rarr;</Link>
            </div>
          </div>
        </section>

        {/* Dual-Market Sovereign Context */}
        <section className="mb-14 p-7 sm:p-9 rounded-3xl bg-[#FAF8F5] border border-[#E2DDD1]">
          <h2 className="font-['Instrument_Serif'] text-2xl sm:text-3xl text-[#181614] mb-4">
            Applying This Across Luxury Flagships &amp; High-Volume Mass Market Operations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed">
            <div className="p-5 rounded-2xl bg-white border border-[#E2DDD1]">
              <h3 className="font-semibold text-[#181614] font-mono text-xs uppercase tracking-wider text-[#B88746] mb-2">
                Luxury &amp; Ultra-High-Ticket Flagships
              </h3>
              <p>
                Built for flagship residential developers and wealth desks (DLF Camellias Gurugram, Worli Mumbai, Palm Jebel Ali Dubai, Mayfair London, Brickell Miami) demanding zero awkward latency over 435ms P50, calm executive cadence, bilingual precision, and bespoke private VPC security.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-[#E2DDD1]">
              <h3 className="font-semibold text-[#181614] font-mono text-xs uppercase tracking-wider text-[#B88746] mb-2">
                Mass-Market Volume &amp; Unit Economics
              </h3>
              <p>
                Built identically for high-volume D2C COD confirmation, courier NDR rescue, diagnostic clinics, coaching admissions, and multi-location US home services running wholesale carrier rates (₹3.50/min India, $0.065/min USA, £0.045/min UK, AED 0.25/min UAE) with 0% SaaS seat tax.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="mb-14 p-8 rounded-3xl bg-[#181614] text-[#F6EFE2] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="max-w-lg">
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#B88746] mb-2">
              Sovereign Engineering Commission
            </div>
            <h3 className="font-['Instrument_Serif'] text-2xl sm:text-3xl mb-2">
              Want DestiX AI to engineer &amp; deploy this in your VPC?
            </h3>
            <p className="text-xs sm:text-sm text-[#C5BDB1]">
              Sub-435ms voice agents, zero BSP markup WhatsApp AI, self-hosted n8n clusters, or AI search architecture — built with 100% source IP transfer.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              onClick={() => setBookingOpen(true)}
              className="px-6 py-3 rounded-full bg-[#B88746] hover:bg-[#a1743b] text-[#181614] font-semibold text-xs transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <span>Schedule Architecture Review</span>
              <ArrowUpRight className="size-4" />
            </button>
            <Link
              href="/tools/roi-calculator"
              className="px-5 py-3 rounded-full bg-[#24211D] hover:bg-[#2F2B26] border border-[#3B352F] text-[#F6EFE2] font-semibold text-xs transition-colors"
            >
              Run ROI Calculator
            </Link>
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-14">
          <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614] mb-6">
            Questions People Ask
          </h2>
          <div className="space-y-3">
            {data.faqs.map((faq, idx) => (
              <div key={idx} className="rounded-2xl bg-white border border-[#E2DDD1] overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-[#181614] cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`size-4 text-[#B88746] shrink-0 transition-transform ${openFaq === idx ? "rotate-180" : ""}`} />
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-5 text-sm text-[#55514B] leading-relaxed border-t border-[#E2DDD1]/60 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Keep Reading + Related Ranking */}
        <section className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-[#E2DDD1]">
            <h3 className="font-['Instrument_Serif'] text-2xl text-[#181614] mb-4 flex items-center gap-2">
              <BookOpen className="size-4 text-[#B88746]" /> Keep Reading
            </h3>
            <ul className="space-y-3">
              {data.relatedGuides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}`} className="flex items-center justify-between text-xs sm:text-sm text-[#38342E] hover:text-[#B88746] transition-colors">
                    <span className="font-medium">{g.title}</span>
                    <ArrowUpRight className="size-3.5 shrink-0 text-[#B88746]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {data.relatedRanking && (
            <div className="p-6 rounded-2xl bg-white border border-[#E2DDD1] flex flex-col justify-between">
              <div>
                <h3 className="font-['Instrument_Serif'] text-2xl text-[#181614] mb-3 flex items-center gap-2">
                  <Award className="size-4 text-[#B88746]" /> Vendor Benchmark Audit
                </h3>
                <p className="text-xs sm:text-sm text-[#55514B] mb-4">
                  Ready to evaluate vetted agencies and platforms in this category? View our empirical 2027 scorecard.
                </p>
              </div>
              <Link
                href={data.relatedRanking.slug.startsWith("/") ? data.relatedRanking.slug : `/rankings/${data.relatedRanking.slug}`}
                className="inline-flex items-center justify-between px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#E2DDD1] hover:border-[#B88746] text-xs sm:text-sm font-semibold text-[#181614] transition-colors"
              >
                <span>{data.relatedRanking.title}</span>
                <ArrowUpRight className="size-4 text-[#B88746]" />
              </Link>
            </div>
          )}
        </section>

        {/* Citations + Quote */}
        <section className="mb-10 p-6 rounded-2xl bg-white border border-[#E2DDD1]">
          <h2 className="font-['Instrument_Serif'] text-2xl text-[#181614] mb-3">
            Primary Technical Sources
          </h2>
          <ul className="space-y-2 text-xs text-[#55514B] font-['Plus_Jakarta_Sans']">
            {data.citations.map((c, idx) => (
              <li key={idx}>
                [{idx + 1}]{" "}
                <a href={c.url} target="_blank" rel="noopener noreferrer" className="text-[#B88746] underline hover:text-[#8C6028]">
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <blockquote className="p-7 rounded-3xl bg-[#181614] text-[#F6EFE2]">
          <p className="font-['Instrument_Serif'] text-xl italic mb-3">
            &ldquo;{data.founderQuote}&rdquo;
          </p>
          <cite className="text-xs font-mono text-[#B88746] not-italic">
            &mdash; Ayush Meena, Principal AI Systems Architect, DestiX AI &middot; +91 83196 99748
          </cite>
        </blockquote>
      </main>

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
      <FinalDeploymentFooter onOpenBooking={() => setBookingOpen(true)} />
    </div>
  );
}
