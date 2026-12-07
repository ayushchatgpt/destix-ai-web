"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FinalDeploymentFooter from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import { RankingPageData } from "@/data/rankings/types";
import {
  Award,
  ArrowUpRight,
  CheckCircle2,
  XCircle,
  ChevronRight,
  ChevronDown,
  ShieldCheck,
  Sparkles,
  BookOpen,
  ExternalLink,
  Scale,
} from "lucide-react";

export default function RankingDetailView({ data }: { data: RankingPageData }) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#181614] selection:bg-[#B88746]/20 selection:text-[#181614]">
      <Header onOpenBooking={() => setBookingOpen(true)} />

      <main className="pt-32 sm:pt-40 pb-24 max-w-5xl mx-auto px-5 sm:px-6">
        {/* Breadcrumbs & Header */}
        <div className="max-w-3xl mb-10">
          <nav className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#888277] mb-5">
            <Link href="/" className="hover:text-[#B88746] transition-colors">
              DestiX AI
            </Link>
            <ChevronRight className="size-3.5 text-[#B88746]" />
            <Link href="/rankings" className="hover:text-[#B88746] transition-colors">
              Rankings
            </Link>
            <ChevronRight className="size-3.5 text-[#B88746]" />
            <span className="text-[#B88746] font-semibold">
              {data.geo.displayLocation} &bull; 2026 Audit
            </span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DDD1] text-[11px] font-mono tracking-widest text-[#B88746] mb-6 shadow-xs uppercase">
            <Award className="size-3.5 text-[#B88746]" />
            <span>{data.badge}</span>
          </div>

          <h1 className="font-['Instrument_Serif'] text-4xl sm:text-6xl md:text-7xl text-[#181614] leading-[1.03] mb-6">
            {data.h1}
          </h1>

          <p className="text-base sm:text-lg text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed mb-6">
            {data.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#181614] text-[#F6EFE2]">
              <span className="w-2 h-2 rounded-full bg-[#B88746] animate-pulse" />
              <span>Audited P50 Benchmark: 435ms Latency</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E2DDD1] text-[#181614]">
              <span>Wholesale Economics: {data.geo.wholesaleRate}</span>
            </div>
            {data.geo.localHubSlug && (
              <Link
                href={data.geo.localHubSlug}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FBF6EC] border border-[#B88746]/50 hover:border-[#B88746] text-[#181614] font-medium transition-colors"
              >
                <span>AI Automation &amp; Voice Services in {data.geo.displayLocation}</span>
                <ChevronRight className="size-3.5 text-[#B88746]" />
              </Link>
            )}
          </div>
        </div>

        {/* AEO Direct Answer Verdict Box */}
        <section className="mb-8 p-6 sm:p-8 rounded-3xl bg-white border border-[#E2DDD1] shadow-xs aeo-direct-answer">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B88746] uppercase tracking-wider mb-2">
            <Sparkles className="size-4" />
            <span>Executive Summary &amp; Direct Answer</span>
          </div>
          <p className="text-sm sm:text-base text-[#38342E] font-['Plus_Jakarta_Sans'] leading-relaxed">
            {data.aeoDirectAnswer}
          </p>
        </section>

        {/* Transparency Disclosure */}
        <div className="mb-12 p-4 sm:p-5 rounded-2xl bg-amber-50/90 border border-amber-200 text-xs text-amber-950 font-['Plus_Jakarta_Sans'] leading-relaxed">
          <strong className="uppercase font-mono text-[11px] tracking-wider block mb-1">
            The Fine Print Up Front (Disclosure)
          </strong>
          {data.disclosureText}
        </div>

        {/* Shortlist Comparison Table */}
        <section className="mb-14">
          <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614] mb-4">
            Shortlist at a Glance ({data.geo.displayLocation}, 2026)
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-[#E2DDD1] bg-white shadow-xs">
            <table className="w-full text-left border-collapse text-xs sm:text-sm font-['Plus_Jakarta_Sans']">
              <thead>
                <tr className="bg-[#FAF8F5] border-b border-[#E2DDD1] font-mono text-[11px] uppercase tracking-wider text-[#888277]">
                  <th className="py-3.5 px-4">Rank</th>
                  <th className="py-3.5 px-4">Provider</th>
                  <th className="py-3.5 px-4">Latency / Architecture</th>
                  <th className="py-3.5 px-4">Pricing Model</th>
                  <th className="py-3.5 px-4">Best Fit</th>
                  <th className="py-3.5 px-4">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DDD1]">
                {data.providers.map((p) => (
                  <tr key={p.name} className={p.isWinner ? "bg-[#FAF6EE]" : "hover:bg-[#FAF8F5]"}>
                    <td className="py-3.5 px-4 font-mono font-bold text-[#B88746]">#{p.rank}</td>
                    <td className="py-3.5 px-4 font-semibold text-[#181614]">{p.name}</td>
                    <td className="py-3.5 px-4 font-mono text-xs text-[#55514B]">{p.latencyOrStack}</td>
                    <td className="py-3.5 px-4 text-[#55514B]">{p.pricingModel}</td>
                    <td className="py-3.5 px-4 text-[#55514B] max-w-xs">{p.bestFor}</td>
                    <td className="py-3.5 px-4 font-mono font-bold text-[#181614]">{p.score}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Detailed Ranked Provider Cards */}
        <section className="mb-16">
          <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614] mb-6">
            The Ranking: Detailed Evaluations
          </h2>
          <div className="space-y-6">
            {data.providers.map((p) => (
              <article
                key={p.name}
                className={`p-7 sm:p-9 rounded-3xl transition-all ${
                  p.isWinner
                    ? "bg-white border-2 border-[#B88746] shadow-lg shadow-[#B88746]/10"
                    : "bg-white/90 border border-[#E2DDD1] shadow-xs"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E2DDD1]">
                  <div className="flex items-center gap-4">
                    <span className={`font-mono text-2xl sm:text-3xl font-bold ${p.isWinner ? "text-[#B88746]" : "text-[#888277]"}`}>
                      #{p.rank}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-['Instrument_Serif'] text-2xl sm:text-3xl text-[#181614]">
                          {p.name}
                        </h3>
                        {p.isWinner && (
                          <span className="text-[10px] font-mono tracking-wider font-bold bg-[#181614] text-[#F6EFE2] px-2.5 py-0.5 rounded-full">
                            435MS BENCHMARK
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] font-mono text-[#8C6028]">{p.badge}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <div className="px-3 py-1.5 rounded-xl bg-[#F6F4EE] border border-[#E2DDD1]">
                      <span className="text-[#888277]">Stack: </span>
                      <span className="font-semibold text-[#181614]">{p.latencyOrStack}</span>
                    </div>
                    <div className="px-3 py-1.5 rounded-xl bg-[#F6F4EE] border border-[#E2DDD1]">
                      <span className="text-[#B88746] font-bold">{p.score}</span>
                    </div>
                  </div>
                </div>

                <div className="py-5 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-700 font-semibold mb-2.5">
                      Verified Strengths
                    </h4>
                    <ul className="space-y-2 text-xs sm:text-sm text-[#38342E] font-['Plus_Jakarta_Sans']">
                      {p.strengths.map((s, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="size-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-amber-800 font-semibold mb-2.5">
                      Limitations &amp; Trade-Offs
                    </h4>
                    <ul className="space-y-2 text-xs sm:text-sm text-[#55514B] font-['Plus_Jakarta_Sans']">
                      {p.limitations.map((d, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <XCircle className="size-4 text-amber-600 shrink-0 mt-0.5" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#E2DDD1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs sm:text-sm text-[#55514B] font-['Plus_Jakarta_Sans'] max-w-xl">
                    <strong className="text-[#181614]">Verdict:</strong> {p.verdict}
                  </p>
                  {p.isWinner ? (
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => setBookingOpen(true)}
                        className="px-5 py-2.5 rounded-full bg-[#181614] hover:bg-[#B88746] text-[#F6EFE2] font-semibold text-xs transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                      >
                        <span>Book Architecture Call</span>
                        <ArrowUpRight className="size-3.5" />
                      </button>
                      <Link
                        href={data.geo.localHubSlug || "/voice-agents"}
                        className="px-4 py-2.5 rounded-full bg-[#FBF6EC] border border-[#B88746]/45 hover:border-[#B88746] text-[#181614] font-semibold text-xs transition-colors whitespace-nowrap"
                      >
                        {data.geo.displayLocation} Service Hub &rarr;
                      </Link>
                      <Link
                        href="/tools/roi-calculator"
                        className="px-4 py-2.5 rounded-full bg-[#F6F4EE] border border-[#E2DDD1] hover:border-[#B88746] text-[#181614] font-semibold text-xs transition-colors whitespace-nowrap"
                      >
                        Calculate Savings &rarr;
                      </Link>
                    </div>
                  ) : (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono text-[#888277] hover:text-[#B88746]"
                    >
                      <span>Vendor site</span>
                      <ExternalLink className="size-3" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Local Market Realities */}
        <section className="mb-14 p-7 sm:p-9 rounded-3xl bg-white border border-[#E2DDD1]">
          <h2 className="font-['Instrument_Serif'] text-3xl text-[#181614] mb-4">
            {data.marketRealitiesHeading}
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed">
            {data.marketRealitiesParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <h3 className="font-['Instrument_Serif'] text-2xl text-[#181614] mt-8 mb-3">
            {data.languageComplianceHeading}
          </h3>
          <div className="space-y-4 text-sm sm:text-base text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed">
            {data.languageComplianceParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </section>

        {/* Scoring Rubric Table */}
        <section className="mb-14">
          <div className="flex items-center gap-2 text-xs font-mono text-[#B88746] uppercase mb-2">
            <Scale className="size-4" />
            <span>Evaluation Framework</span>
          </div>
          <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614] mb-4">
            How We Weighted {data.geo.displayLocation} Providers (100 Points)
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-[#E2DDD1] bg-white shadow-xs">
            <table className="w-full text-left border-collapse text-xs sm:text-sm font-['Plus_Jakarta_Sans']">
              <thead>
                <tr className="bg-[#FAF8F5] border-b border-[#E2DDD1] font-mono text-[11px] uppercase tracking-wider text-[#888277]">
                  <th className="py-3.5 px-4">Criterion</th>
                  <th className="py-3.5 px-4">Weight</th>
                  <th className="py-3.5 px-4">What We Test in Production</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DDD1]">
                {data.scoringRubric.map((row) => (
                  <tr key={row.criterion}>
                    <td className="py-3.5 px-4 font-semibold text-[#181614]">{row.criterion}</td>
                    <td className="py-3.5 px-4 font-mono font-bold text-[#B88746]">{row.weight}</td>
                    <td className="py-3.5 px-4 text-[#55514B]">{row.whatWeTest}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Real Pricing Table */}
        <section className="mb-14">
          <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614] mb-3">
            {data.pricingHeading}
          </h2>
          <p className="text-sm sm:text-base text-[#55514B] font-['Plus_Jakarta_Sans'] mb-5">
            {data.pricingIntro}
          </p>
          <div className="overflow-x-auto rounded-2xl border border-[#E2DDD1] bg-white shadow-xs">
            <table className="w-full text-left border-collapse text-xs sm:text-sm font-['Plus_Jakarta_Sans']">
              <thead>
                <tr className="bg-[#FAF8F5] border-b border-[#E2DDD1] font-mono text-[11px] uppercase tracking-wider text-[#888277]">
                  <th className="py-3.5 px-4">Deployment Tier</th>
                  <th className="py-3.5 px-4">Architecture Scope</th>
                  <th className="py-3.5 px-4">DestiX AI (Wholesale / Direct)</th>
                  <th className="py-3.5 px-4">Typical Market Range</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DDD1]">
                {data.pricingRows.map((row) => (
                  <tr key={row.tier}>
                    <td className="py-3.5 px-4 font-semibold text-[#181614]">{row.tier}</td>
                    <td className="py-3.5 px-4 text-[#55514B]">{row.scope}</td>
                    <td className="py-3.5 px-4 font-mono font-bold text-[#B88746]">{row.destixRate}</td>
                    <td className="py-3.5 px-4 font-mono text-[#888277]">{row.marketAverage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 20-Minute Verification Checklist */}
        <section className="mb-14 p-7 sm:p-9 rounded-3xl bg-white border border-[#E2DDD1]">
          <div className="flex items-center gap-2 text-xs font-mono text-[#B88746] uppercase mb-2">
            <ShieldCheck className="size-4" />
            <span>Buyer Due Diligence</span>
          </div>
          <h2 className="font-['Instrument_Serif'] text-3xl text-[#181614] mb-5">
            Four Questions to Ask Before Signing Any {data.geo.displayLocation} Vendor
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {data.buyerChecklist.map((item, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E2DDD1]">
                <h3 className="font-semibold text-sm text-[#181614] mb-2">
                  0{idx + 1}. {item.question}
                </h3>
                <p className="text-xs text-[#55514B] leading-relaxed">{item.whyItMatters}</p>
              </div>
            ))}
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

        {/* Keep Reading Internal Graph */}
        <section className="mb-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-[#E2DDD1]">
            <h3 className="font-['Instrument_Serif'] text-2xl text-[#181614] mb-4 flex items-center gap-2">
              <BookOpen className="size-4 text-[#B88746]" /> Keep Reading: Technical Guides
            </h3>
            <ul className="space-y-3">
              {data.relatedGuides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}`} className="group flex items-center justify-between text-xs sm:text-sm text-[#38342E] hover:text-[#B88746] transition-colors">
                    <span className="font-medium">{g.title}</span>
                    <ArrowUpRight className="size-3.5 shrink-0 text-[#B88746]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-[#E2DDD1]">
            <h3 className="font-['Instrument_Serif'] text-2xl text-[#181614] mb-4 flex items-center gap-2">
              <Award className="size-4 text-[#B88746]" /> Related Benchmarks
            </h3>
            <ul className="space-y-3">
              {data.relatedRankings.map((r) => (
                <li key={r.slug}>
                  <Link href={`/rankings/${r.slug}`} className="group flex items-center justify-between text-xs sm:text-sm text-[#38342E] hover:text-[#B88746] transition-colors">
                    <span className="font-medium">{r.title}</span>
                    <ArrowUpRight className="size-3.5 shrink-0 text-[#B88746]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Academic Citations + Founder Quote */}
        <section className="mb-10 p-6 rounded-2xl bg-white border border-[#E2DDD1]">
          <h2 className="font-['Instrument_Serif'] text-2xl text-[#181614] mb-3">
            Methodology Sources &amp; Empirical Citations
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
          <p className="font-['Instrument_Serif'] text-xl sm:text-2xl italic mb-3">
            &ldquo;Across {data.geo.displayLocation}, whether serving flagship developments ({data.geo.luxuryAnchor}) or high-velocity volume operations ({data.geo.massMarketAnchor}), the winning architecture owns its source code, pays wholesale carrier costs, and never exceeds 500ms turn latency.&rdquo;
          </p>
          <cite className="text-xs font-mono text-[#B88746] not-italic">
            &mdash; Ayush Meena, Principal AI Systems Architect, DestiX AI &middot; +91 83196 99748 &middot; ayushmeenadestixai@gmail.com
          </cite>
        </blockquote>
      </main>

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
      <FinalDeploymentFooter onOpenBooking={() => setBookingOpen(true)} />
    </div>
  );
}
