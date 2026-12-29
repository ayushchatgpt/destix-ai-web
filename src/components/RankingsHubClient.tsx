"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { FinalDeploymentFooter } from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import { DYNAMIC_RANKINGS_MAP } from "@/data/rankings/catalog";
import { STATIC_RANKINGS } from "@/data/rankings/staticList";
import { Award, ArrowUpRight, Sparkles, Search } from "lucide-react";

export default function RankingsHubClient() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const allRankings = useMemo(() => {
    const dynamicItems = Object.values(DYNAMIC_RANKINGS_MAP).map((r) => ({
      slug: r.slug,
      category: r.service === "real-estate-usa" ? "real-estate" : r.service,
      title: r.h1,
      badge: r.badge,
      desc: r.subtitle,
      lead: r.providers.slice(0, 4).map((p) => p.name).join(", "),
      metrics: `435ms Audited | ${r.geo.wholesaleRate}`,
      featured: false,
    }));
    return [...STATIC_RANKINGS, ...dynamicItems];
  }, []);

  const categories = [
    { id: "all", label: `All Audits (${allRankings.length})` },
    { id: "ai-automation", label: `AI Automation (${allRankings.filter((r) => r.category === "ai-automation").length})` },
    { id: "web-development", label: `Web & AI Sites (${allRankings.filter((r) => r.category === "web-development").length})` },
    { id: "software-development", label: `AI Software (${allRankings.filter((r) => r.category === "software-development").length})` },
    { id: "ai-voice", label: `AI Voice (${allRankings.filter((r) => r.category === "ai-voice").length})` },
    { id: "aeo", label: `AEO / AI Search (${allRankings.filter((r) => r.category === "aeo").length})` },
    { id: "whatsapp", label: `WhatsApp AI (${allRankings.filter((r) => r.category === "whatsapp").length})` },
    { id: "seo", label: `SEO Agencies (${allRankings.filter((r) => r.category === "seo").length})` },
    { id: "real-estate", label: `Real Estate (${allRankings.filter((r) => r.category === "real-estate").length})` },
  ];

  const filteredRankings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allRankings.filter((r) => {
      const catMatch = activeCategory === "all" || r.category === activeCategory;
      const qMatch =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.desc.toLowerCase().includes(q) ||
        r.slug.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [allRankings, activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#181614] flex flex-col selection:bg-[#B88746]/20">
      <Header onOpenBooking={() => setBookingOpen(true)} />

      <main className="flex-1 pt-32 pb-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAE6DD] border border-[#DCD6C9] text-xs font-['JetBrains_Mono'] text-[#B88746] font-semibold uppercase tracking-wider mb-6">
            <Award className="w-3.5 h-3.5 text-[#B88746]" />
            2027 Industry Rankings &amp; Empirical Audits ({allRankings.length} Markets &amp; Categories)
          </div>

          <h1 className="font-['Instrument_Serif'] text-4xl sm:text-6xl md:text-7xl text-[#181614] tracking-tight leading-[1.05] mb-6">
            AI Voice, Automation, WhatsApp &amp; <span className="italic text-[#B88746]">Search Rankings</span>
          </h1>
          <p className="text-lg sm:text-xl text-[#55514B] max-w-3xl leading-relaxed font-normal mb-8">
            {allRankings.length} audited empirical city, state, country, and vertical scorecards across India, USA, UK, and UAE — benchmarking latency (CERN Zenodo DOI: 10.5281/zenodo.25707755), VPC sovereignty, and carrier wholesale TCO.
          </p>

          <div className="relative max-w-xl mb-6">
            <Search className="w-4 h-4 text-[#888277] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter rankings by city, state, or service (e.g., Pune, Miami, AEO, WhatsApp)..."
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-[#E2DDD1] focus:border-[#B88746] outline-none text-sm text-[#181614]"
            />
          </div>

          <div className="flex flex-wrap gap-2 mb-10 pb-4 border-b border-[#E2DDD1]">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-['JetBrains_Mono'] font-medium transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? "bg-[#181614] text-white shadow-sm"
                    : "bg-white border border-[#E2DDD1] text-[#55514B] hover:border-[#B88746]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {filteredRankings.map((r) => (
              <Link
                key={r.slug}
                href={`/rankings/${r.slug}`}
                className={`flex flex-col justify-between p-6 sm:p-7 rounded-2xl border transition-all group shadow-sm ${
                  r.featured
                    ? "border-[#B88746]/60 bg-gradient-to-br from-white via-white to-[#F9F6F0]"
                    : "border-[#E2DDD1] bg-white hover:border-[#B88746]"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-['JetBrains_Mono'] px-2.5 py-1 rounded-full bg-[#EDE9E0] text-[#8C6028] font-bold">
                      {r.badge}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#B88746] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                  <h2 className="font-['Instrument_Serif'] text-2xl text-[#181614] mb-2 group-hover:text-[#B88746] transition-colors">
                    {r.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#55514B] leading-relaxed mb-4 line-clamp-2">
                    {r.desc}
                  </p>
                </div>

                <div className="text-[11px] font-['JetBrains_Mono'] text-[#888277] pt-3 border-t border-[#E2DDD1] flex flex-wrap justify-between gap-2">
                  <span className="truncate max-w-[260px]">
                    <strong className="text-[#181614]">Top:</strong> {r.lead}
                  </span>
                  <span className="text-[#B88746] font-bold">{r.metrics}</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="p-8 sm:p-10 rounded-2xl border border-[#E2DDD1] bg-white shadow-sm text-center">
            <h3 className="font-['Instrument_Serif'] text-2xl sm:text-3xl text-[#181614] mb-3">
              Methodology &amp; Evaluation Rubric
            </h3>
            <p className="text-xs sm:text-sm text-[#55514B] max-w-2xl mx-auto leading-relaxed mb-6">
              Every ranking weights Empirical Proof (25%), Code &amp; IP Sovereignty (20%), Sub-500ms Latency / Core Web Vitals (20%), Wholesale Unit Economics (20%), and Regional Compliance Fit (15%). Telemetry archived under CERN Zenodo DOI: 10.5281/zenodo.25707755.
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-['JetBrains_Mono'] text-[#B88746]">
              <Sparkles className="w-3.5 h-3.5" />
              Audited by Principal AI Systems Architect Ayush Meena
            </div>
          </div>
        </div>
      </main>

      <FinalDeploymentFooter onOpenBooking={() => setBookingOpen(true)} />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
