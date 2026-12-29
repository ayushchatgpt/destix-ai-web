"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FinalDeploymentFooter from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import { ALL_DYNAMIC_GUIDES } from "@/data/guides/catalog";
import { STATIC_GUIDES } from "@/data/guides/staticList";
import {
  BookOpen,
  ArrowUpRight,
  Zap,
  Sparkles,
  ExternalLink,
  Search,
  MessageSquare,
  Workflow,
  Award,
  Globe,
} from "lucide-react";

export default function GuidesHubClient() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const allGuides = useMemo(() => {
    const dyn = ALL_DYNAMIC_GUIDES.map((g) => ({
      slug: g.slug,
      category: g.category,
      title: g.h1,
      desc: g.subtitle,
      tag: g.badge,
      readTime: g.readTime,
      featured: false,
    }));
    return [...STATIC_GUIDES, ...dyn];
  }, []);

  const categories = [
    { id: "all", label: `All Guides (${allGuides.length})` },
    { id: "ai-automation", label: `AI Automation (${allGuides.filter((g) => g.category === "ai-automation").length})` },
    { id: "web-engineering", label: `Websites & 3D (${allGuides.filter((g) => g.category === "web-engineering").length})` },
    { id: "software-engineering", label: `AI Software (${allGuides.filter((g) => g.category === "software-engineering").length})` },
    { id: "voice-ai", label: `Voice AI (${allGuides.filter((g) => g.category === "voice-ai").length})` },
    { id: "whatsapp", label: `WhatsApp AI (${allGuides.filter((g) => g.category === "whatsapp").length})` },
    { id: "aeo", label: `AEO / AI Search (${allGuides.filter((g) => g.category === "aeo").length})` },
    { id: "seo", label: `Technical SEO (${allGuides.filter((g) => g.category === "seo").length})` },
  ];

  const filteredGuides = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allGuides.filter((g) => {
      const catMatch = activeCategory === "all" || g.category === activeCategory;
      const qMatch =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.desc.toLowerCase().includes(q) ||
        g.slug.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [allGuides, activeCategory, searchQuery]);

  const iconForCategory = (cat: string) => {
    if (cat === "whatsapp") return MessageSquare;
    if (cat === "ai-automation") return Workflow;
    if (cat === "aeo") return Award;
    if (cat === "seo" || cat === "web-engineering") return Globe;
    if (cat === "software-engineering") return Sparkles;
    return Zap;
  };

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#181614] selection:bg-[#B88746]/20 selection:text-[#181614]">
      <Header onOpenBooking={() => setBookingOpen(true)} />

      <section className="pt-36 sm:pt-44 pb-12 max-w-6xl mx-auto px-5 sm:px-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DDD1] text-[11px] font-mono tracking-widest text-[#B88746] mb-6 shadow-xs">
            <BookOpen className="size-3.5 text-[#B88746]" />
            <span className="font-semibold text-[#181614]">
              DESTIX AI TECHNICAL LIBRARY &bull; {allGuides.length} ENGINEERING GUIDES
            </span>
          </div>

          <h1 className="font-['Instrument_Serif'] text-5xl sm:text-7xl md:text-8xl text-[#181614] leading-[0.95] mb-6">
            Engineering Pillar <span className="italic text-[#B88746]">Guides.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed max-w-2xl mb-8">
            {allGuides.length} practitioner guides covering low-latency voice telephony, WhatsApp Cloud API, self-hosted n8n automation, technical SEO, and Princeton/IIT Delhi GEO — bound to CERN Zenodo DOI: <code className="bg-[#EAE5D9] px-2 py-0.5 rounded text-[#181614] font-mono text-xs">10.5281/zenodo.25707755</code>.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button
              onClick={() => setBookingOpen(true)}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#181614] hover:bg-[#B88746] text-[#F6F4EE] font-semibold text-sm transition-all duration-300 shadow-md flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>Schedule Architectural Scoping Session</span>
              <ArrowUpRight className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
            <a
              href="https://doi.org/10.5281/zenodo.25707755"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-4 rounded-full border border-[#D5CFC2] hover:border-[#B88746] text-[#55514B] hover:text-[#181614] font-mono text-xs transition-colors flex items-center justify-center gap-2"
            >
              <span>CERN Zenodo Benchmark DOI</span>
              <ExternalLink className="size-3.5" />
            </a>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-6 mb-10">
        <div className="relative max-w-xl mb-6">
          <Search className="w-4 h-4 text-[#888277] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search 85 technical guides (e.g., latency, n8n, WhatsApp, TCPA, schema, COD)..."
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-[#E2DDD1] focus:border-[#B88746] outline-none text-sm text-[#181614]"
          />
        </div>

        <div className="flex flex-wrap gap-2 pb-4 border-b border-[#E2DDD1]">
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
      </section>

      <main className="max-w-6xl mx-auto px-5 sm:px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGuides.map((guide) => {
            const Icon = iconForCategory(guide.category);
            return (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className={`group flex flex-col justify-between p-6 sm:p-7 rounded-2xl border transition-all duration-300 hover:shadow-lg ${
                  guide.featured
                    ? "bg-gradient-to-b from-white via-white to-[#FDFCF8] border-[#B88746]/50 shadow-sm"
                    : "bg-white border-[#E2DDD1] hover:border-[#B88746]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[10px] font-mono tracking-widest uppercase px-2.5 py-1 rounded-full bg-[#EAE5D9] text-[#7A7468] font-bold">
                      {guide.tag}
                    </span>
                    <span className="text-[11px] font-mono text-[#8C857B]">
                      {guide.readTime}
                    </span>
                  </div>

                  <div className="flex items-start gap-3 mb-3">
                    <div className="p-2.5 rounded-xl bg-[#F6F4EE] border border-[#E2DDD1] group-hover:border-[#B88746] transition-colors shrink-0">
                      <Icon className="size-4 text-[#B88746]" />
                    </div>
                    <h2 className="font-['Instrument_Serif'] text-xl sm:text-2xl text-[#181614] leading-snug group-hover:text-[#B88746] transition-colors">
                      {guide.title}
                    </h2>
                  </div>

                  <p className="text-xs sm:text-sm text-[#55514B] leading-relaxed mb-5 font-['Plus_Jakarta_Sans'] line-clamp-3">
                    {guide.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#EAE5D9] flex items-center justify-between text-xs font-mono">
                  <span className="text-[#8C857B]">10.5281/zenodo.25707755</span>
                  <span className="inline-flex items-center gap-1 text-[#B88746] font-semibold group-hover:translate-x-1 transition-transform">
                    Read Guide
                    <ArrowUpRight className="size-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-16 p-8 sm:p-12 rounded-2xl bg-white border border-[#E2DDD1] shadow-xs">
          <div className="max-w-3xl mx-auto text-center">
            <Sparkles className="size-6 text-[#B88746] mx-auto mb-4" />
            <h3 className="font-['Instrument_Serif'] text-2xl sm:text-3xl text-[#181614] mb-4">
              Ground-Truth Telephony &amp; Systems Engineering
            </h3>
            <p className="text-sm text-[#55514B] leading-relaxed mb-6">
              DestiX AI builds sovereign voice pipelines, zero-markup WhatsApp Cloud API systems, self-hosted n8n workflows, and AEO architectures inside client-owned infrastructure.
            </p>
            <div className="text-xs font-mono text-[#8C857B]">
              Principal AI Systems Architect: <span className="text-[#181614] font-semibold">Ayush Meena</span> &bull; Wikidata: <span className="text-[#B88746]">Q142174891</span>
            </div>
          </div>
        </div>
      </main>

      <FinalDeploymentFooter onOpenBooking={() => setBookingOpen(true)} />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
