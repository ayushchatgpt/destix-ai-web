"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Globe, PhoneCall, Lock } from "lucide-react";

export function SelectedWorks() {
  const publicLiveWorks = [
    {
      num: "01",
      name: "ACP Dubai",
      domain: "acpdubai.com",
      url: "https://acpdubai.com",
      location: "Dubai, UAE",
      category: "Luxury Real Estate & Private Capital",
      problem: "Generic portal traffic leaking high-net-worth buyers due to slow brochure pages and manual advisor routing.",
      systemBuilt: "Bespoke Next.js capital flagship with Swiss editorial hierarchy, structured portfolio views, and direct investor routing.",
      proofLabel: "acpdubai.com",
      stack: ["Next.js App Router", "Lead Routing", "UAE Market"],
      theme: "dark" as const,
      eyebrow: "DUBAI PRIME REAL ESTATE",
      previewTitle: "Private Capital & Waterfront Portfolios",
    },
    {
      num: "02",
      name: "Birch Stays",
      domain: "birchstays.com",
      url: "https://birchstays.com",
      location: "India · Hospitality",
      category: "Direct Reservation Platform",
      problem: "High OTA marketplace commissions eating margins across boutique hospitality stays.",
      systemBuilt: "Fast, editorial direct-booking storefront built for curated property discovery and commission-free reservation capture.",
      proofLabel: "birchstays.com",
      stack: ["Next.js SSR", "Direct Booking Flow", "Brand UI"],
      theme: "light" as const,
      eyebrow: "BOUTIQUE HOSPITALITY",
      previewTitle: "Curated Stays & Direct Concierge Reservations",
    },
    {
      num: "03",
      name: "Ayana Woods",
      domain: "ayanawoods.com",
      url: "https://ayanawoods.com",
      location: "India · Retreats",
      category: "Luxury Nature Retreat",
      problem: "Offline inquiry friction losing weekend estate guests searching on mobile devices.",
      systemBuilt: "Atmospheric mobile-first retreat platform wired straight into instant WhatsApp inquiry handoff.",
      proofLabel: "ayanawoods.com",
      stack: ["Custom Frontend", "Mobile UX", "WhatsApp Flow"],
      theme: "bronze" as const,
      eyebrow: "NATURE LUXURY RETREAT",
      previewTitle: "Atmospheric Retreat & Instant Inquiry",
    },
  ];

  return (
    <section id="works" className="scroll-mt-28 py-16 sm:py-20 bg-[#F6F4EE] relative border-b border-[#E2DDD1]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E2DDD1] text-[11px] font-['JetBrains_Mono'] tracking-[0.16em] text-[#55514B] mb-3.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
              (02) VERIFIED LIVE CLIENT BUILDS &amp; SYSTEMS PROOF
            </div>
            <h2 className="font-['Instrument_Serif'] text-4xl sm:text-5xl md:text-6xl text-[#181614] leading-[1.0]">
              Live in production.{" "}
              <span className="italic text-[#B88746]">Inspect the work directly.</span>
            </h2>
          </div>
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-[#E2DDD1] hover:border-[#2563EB] text-xs font-semibold text-[#181614] transition-colors self-start md:self-end whitespace-nowrap"
          >
            <span>All Case Studies &amp; NDA Dossiers</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#2563EB]" />
          </Link>
        </div>

        {/* 3 Editorial Case Cards: Problem -> System Built -> Live Link Proof */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-7">
          {publicLiveWorks.map((work) => (
            <div
              key={work.domain}
              className="group rounded-3xl bg-white border border-[#E2DDD1] hover:border-[#2563EB]/60 overflow-hidden transition-all duration-300 shadow-xs hover:shadow-[0_20px_50px_-24px_rgba(24,22,20,0.12)] flex flex-col justify-between"
            >
              {/* Simulated Browser Preview Frame */}
              <div className="p-4 pb-0">
                <div
                  className={`rounded-2xl border p-4 h-40 flex flex-col justify-between relative overflow-hidden ${
                    work.theme === "dark"
                      ? "bg-[#131210] border-[#2D2824] text-[#F6EFE2]"
                      : work.theme === "bronze"
                      ? "bg-[#231F1A] border-[#3B332A] text-[#F6EFE2]"
                      : "bg-[#FAF8F4] border-[#E2DDD1] text-[#181614]"
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-['JetBrains_Mono'] opacity-80">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
                      <span className="w-2 h-2 rounded-full bg-[#B88746]" />
                      <span className="w-2 h-2 rounded-full bg-current opacity-30" />
                    </div>
                    <span className="px-2 py-0.5 rounded-full border border-current/20 text-[10px]">
                      https://{work.domain}
                    </span>
                  </div>

                  <div>
                    <div className="text-[10px] font-['JetBrains_Mono'] uppercase tracking-widest text-[#B88746] mb-1">
                      {work.eyebrow}
                    </div>
                    <div className="font-['Instrument_Serif'] text-2xl leading-tight">
                      {work.previewTitle}
                    </div>
                  </div>
                </div>
              </div>

              {/* Problem -> System Built -> Live Link Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[11px] font-['JetBrains_Mono'] text-[#888277] mb-1.5">
                    <span className="text-[#1D4ED8] font-bold">PROJECT {work.num}</span>
                    <span>{work.location}</span>
                  </div>
                  <h3 className="font-['Instrument_Serif'] text-3xl text-[#181614] mb-3">
                    {work.name}
                  </h3>

                  <div className="space-y-2.5 text-xs leading-relaxed mb-5 border-t border-[#E2DDD1]/80 pt-3.5">
                    <div>
                      <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider text-[#888277] font-semibold block">
                        Problem
                      </span>
                      <p className="text-[#55514B]">{work.problem}</p>
                    </div>
                    <div>
                      <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider text-[#B88746] font-semibold block">
                        System Built
                      </span>
                      <p className="text-[#181614] font-medium">{work.systemBuilt}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {work.stack.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full bg-[#F6F4EE] border border-[#E2DDD1] text-[10px] font-['JetBrains_Mono'] text-[#55514B]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={work.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full px-4 py-3 rounded-xl bg-[#181614] hover:bg-[#2563EB] text-[#F6F4EE] hover:text-white text-xs font-semibold transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-[#B88746] group-hover:text-white" />
                    Live Proof: {work.proofLabel}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Verified Enterprise Telemetry & Benchmark Card (NDA + Open-Source Proof) */}
        <div className="rounded-3xl bg-[#131210] text-[#F6EFE2] border border-[#2D2824] p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-2.5">
            <div className="inline-flex items-center gap-2 text-[11px] font-['JetBrains_Mono'] uppercase tracking-widest text-[#B88746]">
              <Lock className="w-3.5 h-3.5" />
              <span>ENTERPRISE NDA SYSTEMS &amp; OPEN-SOURCE TELEPHONY AUDIT</span>
            </div>
            <h3 className="font-['Instrument_Serif'] text-3xl sm:text-4xl leading-tight">
              Verifiable 435ms voice pipelines &amp; private-cloud n8n automations.
            </h3>
            <p className="text-sm text-[#C5BDB1] leading-relaxed max-w-2xl">
              Production voice telephony, TRAI DLT 140/160 dialers, and self-hosted n8n CRM deployments run under strict client VPC isolation and NDA protection. Full synthetic latency telemetry across 524,000 benchmarked calls is open-source on GitHub and CERN Zenodo.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-2.5">
            <a
              href="https://doi.org/10.5281/zenodo.24435851"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-[#1F1C18] hover:bg-[#2C2822] border border-[#3A332E] text-xs font-['JetBrains_Mono'] flex items-center justify-between transition-colors"
            >
              <span>CERN Zenodo Benchmark DOI</span>
              <ArrowUpRight className="w-4 h-4 text-[#B88746]" />
            </a>
            <Link
              href="/studio"
              className="px-5 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-xs flex items-center justify-between transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <PhoneCall className="w-3.5 h-3.5" />
                Audition Live Voice Studio
              </span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SelectedWorks;
