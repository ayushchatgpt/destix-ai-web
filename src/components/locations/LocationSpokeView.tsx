"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FinalDeploymentFooter from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import { CanonicalLocationMeta } from "@/data/locations";
import {
  LocationSpokeProfile,
  getLocationAutomationPath,
  getLocationWebPath,
} from "@/data/locationSpokes";
import {
  ArrowUpRight,
  ChevronRight,
  CheckCircle2,
  MapPin,
  Workflow,
  Globe,
  Code2,
  Gauge,
  Plus,
  Minus,
} from "lucide-react";

interface LocationSpokeViewProps {
  mode: "automation" | "web";
  meta: CanonicalLocationMeta;
  spoke: LocationSpokeProfile;
}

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
    sector: "Hospitality Direct Reservations",
    desc: "Editorial direct-booking platform reducing OTA commission loss with rapid 4G/5G mobile rendering.",
  },
  {
    name: "Ayana Woods",
    url: "https://ayanawoods.com",
    domain: "ayanawoods.com",
    sector: "Retreat Showcase & WhatsApp Flow",
    desc: "Mobile-first property storefront wired directly into instant WhatsApp concierge reservation flows.",
  },
];

export default function LocationSpokeView({
  mode,
  meta,
  spoke,
}: LocationSpokeViewProps) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const isAuto = mode === "automation";
  const peerHref = isAuto
    ? getLocationWebPath(spoke.key)
    : getLocationAutomationPath(spoke.key);
  const peerLabel = isAuto
    ? `Need an AI Website in ${spoke.shortName}?`
    : `Need n8n & CRM Automation in ${spoke.shortName}?`;

  const faqs = isAuto
    ? [
        {
          q: `What does DestiX AI automate first for ${spoke.shortName} businesses?`,
          a: `We begin with a 30-minute process-mapping session. Rather than layering AI onto broken lead handoffs, we isolate high-leverage bottlenecks across ${spoke.crmStack}, WhatsApp Cloud API, GST/document processing, and calendar booking—then automate repeatable steps inside private cloud n8n & Python workers.`,
        },
        {
          q: `How does pricing work in ${spoke.shortName}?`,
          a: `Engagements start with a 14-day Pilot Sprint at ${spoke.currencyPilotPrice} delivering one live workflow inside your cloud VPC. Full multi-system automation sprints run ${spoke.currencySprintRange} fixed quote with 100% source-code ownership and zero recurring SaaS seat lock-in.`,
        },
        {
          q: `Are deployments compliant with ${meta.complianceLabel}?`,
          a: `Yes. Workflows deploy inside isolated regional cloud VPCs aligned with ${meta.complianceLabel}, supporting ${meta.languages} buyer and staff interactions without exposing customer records to multi-tenant SaaS task clouds.`,
        },
      ]
    : [
        {
          q: `Why choose Next.js over WordPress templates in ${spoke.shortName}?`,
          a: `${spoke.webAdvantageNote} Static-first Next.js 16 prevents third-party plugin regressions, holds sub-1.2s mobile LCP, avoids fragile Elementor maintenance, and pairs directly with WhatsApp Cloud API, HubSpot/Zoho/Salesforce webhooks, and technical AEO schema.`,
        },
        {
          q: `What do custom AI websites cost in ${spoke.shortName}?`,
          a: `Focused Next.js conversion websites start from ${spoke.currencyWebStarting}. Platforms adding RAG AI chat, CRM/n8n sync, or multi-language landing engines range ${spoke.currencyWebAiRange}, and custom 3D WebGL or Next.js + FastAPI customer portals run ${spoke.currencyPortalRange}.`,
        },
        {
          q: `Can we inspect live production builds before commissioning?`,
          a: `Yes. Open acpdubai.com, birchstays.com, and ayanawoods.com directly on your phone to inspect typography, load speed, and enquiry flows shipped by our engineering team.`,
        },
      ];

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#181614] selection:bg-[#B88746]/20 selection:text-[#181614]">
      <Header onOpenBooking={() => setBookingOpen(true)} />

      <main className="pt-36 sm:pt-44 pb-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 mb-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-[#888277]">
            <Link href="/" className="hover:text-[#181614] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#B88746]" />
            <Link href={meta.slug} className="hover:text-[#181614] transition-colors">{meta.locationName}</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#B88746]" />
            <span className="text-[#181614] font-semibold">
              {isAuto ? "AI Automation Agency" : "AI Web Agency"}
            </span>
          </nav>
        </div>

        {/* Hero */}
        <section className="max-w-6xl mx-auto px-5 sm:px-6 pb-16">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DDD1] text-[11px] font-mono tracking-widest text-[#B88746] font-bold uppercase mb-6 shadow-2xs">
              <MapPin className="w-3.5 h-3.5" />
              <span>
                {isAuto ? "AI AUTOMATION AGENCY" : "AI WEB & NEXT.JS AGENCY"} • {meta.locationName.toUpperCase()}
              </span>
            </div>

            <h1 className="font-['Instrument_Serif'] text-5xl sm:text-7xl md:text-8xl text-[#181614] leading-[0.95] mb-6">
              {isAuto ? "AI Automation Agency in " : "AI Web Agency & Websites in "}
              <span className="italic text-[#B88746]">{spoke.shortName}.</span>
            </h1>

            <p className="text-base sm:text-xl text-[#55514B] leading-relaxed max-w-3xl mb-8">
              {isAuto
                ? `DestiX AI builds self-hosted n8n workflow automation, CRM integration (${spoke.crmStack}), 0%-markup WhatsApp Cloud API systems, GST/invoice OCR, and internal AI software for organizations across ${meta.locationName}—with ${meta.complianceLabel} readiness and 100% client code ownership.`
                : `DestiX AI engineers static-first Next.js websites (from ${spoke.currencyWebStarting}), custom Three.js 3D WebGL experiences, grounded AI assistants, and direct WhatsApp + CRM conversion funnels for teams across ${meta.locationName}. ${spoke.webAdvantageNote}`}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setBookingOpen(true)}
                className="px-8 py-4 rounded-full bg-[#181614] hover:bg-[#B88746] text-[#F6F4EE] font-semibold text-sm transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <span>{isAuto ? "Book Process-Mapping Call" : "Book 15-Min Website Scope"}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <a
                href="tel:+918319699748"
                className="px-7 py-4 rounded-full bg-white border border-[#E2DDD1] hover:border-[#B88746] text-[#181614] font-semibold text-sm transition-colors"
              >
                Direct Desk (+91 83196 99748)
              </a>
              <Link
                href={peerHref}
                className="px-6 py-4 rounded-full bg-transparent hover:bg-black/5 text-[#55514B] hover:text-[#181614] text-sm font-semibold transition-colors"
              >
                {peerLabel} &rarr;
              </Link>
            </div>
          </div>

          <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-[#EDE8DC]/75 border border-[#B88746]/40">
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#8F6426] font-bold mb-2">
              {isAuto ? `VERIFIED SCOPE // ${meta.locationName.toUpperCase()}` : `TRANSPARENT PRICING // ${meta.locationName.toUpperCase()}`}
            </div>
            <p className="text-sm sm:text-base text-[#38342E] leading-relaxed">
              {isAuto
                ? `Regional Summary: Serving ${meta.locationName} with ${meta.languages} operational fluency (${meta.telecomCarriers}). Start cleanly with a 14-day Pilot Sprint (${spoke.currencyPilotPrice}) or fixed workflow & CRM builds (${spoke.currencySprintRange}) in your own VPC.`
                : `Build Tiers: Fast Next.js conversion websites start from ${spoke.currencyWebStarting}. AI chat + CRM/WhatsApp platforms run ${spoke.currencyWebAiRange}, and custom 3D WebGL or Next.js + FastAPI portals run ${spoke.currencyPortalRange} with full Git ownership.`}
            </p>
          </div>
        </section>

        {/* Core Matrix or Live Builds */}
        {isAuto ? (
          <section className="py-16 bg-white border-y border-[#E2DDD1]">
            <div className="max-w-6xl mx-auto px-5 sm:px-6">
              <div className="max-w-3xl mb-12">
                <span className="text-xs font-mono text-[#B88746] uppercase tracking-wider font-semibold">
                  WE MAP THE PROCESS BEFORE WE AUTOMATE IT
                </span>
                <h2 className="font-['Instrument_Serif'] text-3xl sm:text-5xl text-[#181614] mt-2 mb-4">
                  Production Workflows Built for {spoke.shortName}
                </h2>
                <p className="text-sm sm:text-base text-[#55514B] leading-relaxed">
                  Supported integrations include {spoke.crmStack}. Every engagement begins by isolating broken handoffs before deploying deterministic n8n nodes, dead-letter retries, and structured error alerts.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {spoke.automationPriorities.map((p) => (
                  <div key={p.title} className="p-7 rounded-3xl bg-[#F6F4EE]/70 border border-[#E2DDD1]">
                    <div className="flex items-center justify-between mb-3 text-xs font-mono">
                      <span className="text-[#B88746] font-bold uppercase flex items-center gap-1.5">
                        <Workflow className="w-4 h-4" /> ENGINEERING SPEC
                      </span>
                      <span className="font-semibold text-[#181614]">{p.metric}</span>
                    </div>
                    <h3 className="font-['Instrument_Serif'] text-2xl sm:text-3xl text-[#181614] mb-2">{p.title}</h3>
                    <p className="text-sm text-[#55514B] leading-relaxed">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : (
          <section className="py-16 bg-white border-y border-[#E2DDD1]">
            <div className="max-w-6xl mx-auto px-5 sm:px-6">
              <div className="max-w-2xl mb-10">
                <span className="text-xs font-mono text-[#B88746] uppercase tracking-wider font-semibold">
                  INSPECTABLE LIVE CLIENT WEBSITES
                </span>
                <h2 className="font-['Instrument_Serif'] text-3xl sm:text-5xl text-[#181614] mt-2">
                  Real Next.js Production Sites You Can Open Today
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
                      <h3 className="font-['Instrument_Serif'] text-3xl text-[#181614] group-hover:text-[#B88746] mb-2">
                        {b.name}
                      </h3>
                      <p className="text-sm text-[#55514B] leading-relaxed mb-5">{b.desc}</p>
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
        )}

        {/* Regional Corridors & Pillar Cross-Links */}
        <section className="py-16 max-w-6xl mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 p-8 rounded-3xl bg-white border border-[#E2DDD1]">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#B88746] font-bold mb-2">
                <Gauge className="w-4 h-4" />
                <span>LOCAL DEPLOYMENT FOCUS • {spoke.shortName.toUpperCase()}</span>
              </div>
              <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614] mb-5">
                How {spoke.shortName} Teams Deploy DestiX AI
              </h2>
              <ul className="space-y-4 text-sm text-[#55514B]">
                {spoke.corridorUseCases.map((u) => (
                  <li key={u} className="flex gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#B88746] mt-1 shrink-0" />
                    <span>{u}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 p-8 rounded-3xl bg-[#181614] text-[#F6EFE2]">
              <div className="text-xs font-mono uppercase tracking-wider text-[#B88746] font-bold mb-3">
                RELATED {spoke.shortName.toUpperCase()} &amp; CORE LINKS
              </div>
              <div className="space-y-3 text-xs font-mono">
                <Link href={meta.slug} className="flex items-center justify-between p-3 rounded-xl bg-[#221F1B] border border-[#332E29] hover:border-[#B88746]">
                  <span>{meta.locationName} Overview &amp; Voice Hub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B88746]" />
                </Link>
                <Link href="/services/software-development" className="flex items-center justify-between p-3 rounded-xl bg-[#221F1B] border border-[#332E29] hover:border-[#B88746]">
                  <span className="inline-flex items-center gap-2"><Code2 className="w-3.5 h-3.5 text-[#B88746]" /> Custom AI Software &amp; Portals</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B88746]" />
                </Link>
                <Link href="/services/n8n-automation" className="flex items-center justify-between p-3 rounded-xl bg-[#221F1B] border border-[#332E29] hover:border-[#B88746]">
                  <span>Self-Hosted n8n Workflows</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B88746]" />
                </Link>
                <Link href="/websites" className="flex items-center justify-between p-3 rounded-xl bg-[#221F1B] border border-[#332E29] hover:border-[#B88746]">
                  <span>Websites &amp; 3D WebGL Showcase</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B88746]" />
                </Link>
                <Link href="/services" className="flex items-center justify-between p-3 rounded-xl bg-[#221F1B] border border-[#332E29] hover:border-[#B88746]">
                  <span>Full Services Directory (/services)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B88746]" />
                </Link>
                <Link href={meta.rankingSlug} className="flex items-center justify-between p-3 rounded-xl bg-[#221F1B] border border-[#332E29] hover:border-[#B88746]">
                  <span>{meta.rankingLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B88746]" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="max-w-4xl mx-auto px-5 sm:px-6 pt-4">
          <h2 className="font-['Instrument_Serif'] text-3xl sm:text-5xl text-[#181614] mb-8 text-center">
            {spoke.shortName} Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((f, i) => {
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
