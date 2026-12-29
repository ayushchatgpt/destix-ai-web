"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Workflow, PhoneCall, Globe, SearchCheck, Layers, Code2 } from "lucide-react";
import { CANONICAL_LOCATIONS_REGISTRY } from "@/data/locations";
import { getLocationAutomationPath, getLocationWebPath } from "@/data/locationSpokes";

interface LocationServiceBridgeProps {
  locationKey: string;
  onOpenBooking?: () => void;
}

export function LocationServiceBridge({ locationKey, onOpenBooking }: LocationServiceBridgeProps) {
  const loc = CANONICAL_LOCATIONS_REGISTRY[locationKey] || CANONICAL_LOCATIONS_REGISTRY.india;
  const autoPath = getLocationAutomationPath(locationKey);
  const webPath = getLocationWebPath(locationKey);

  const pillars = [
    {
      num: "01",
      title: `AI Automation in ${loc.locationName}`,
      desc: "Self-hosted n8n pipelines, lead enrichment, HubSpot/Salesforce/Zoho syncing, and automated back-office workflows without per-task SaaS bloat.",
      href: autoPath,
      icon: Workflow,
    },
    {
      num: "02",
      title: "Sub-500ms AI Voice Systems",
      desc: `Inbound reception and <45s speed-to-lead outbound calling over ${loc.didCode} (${loc.telecomCarriers}) with ${loc.languages}.`,
      href: "/services/voice-agents",
      icon: PhoneCall,
    },
    {
      num: "03",
      title: `AI Web Agency in ${loc.locationName}`,
      desc: "Static-first Next.js websites (from ₹50k / $1k), 3D WebGL showcases, live sites (acpdubai.com, birchstays.com, ayanawoods.com) & 0%-markup WhatsApp flows.",
      href: webPath,
      icon: Globe,
    },
    {
      num: "04",
      title: "Custom Software, AEO & GEO",
      desc: "Next.js 16 + Python FastAPI internal portals, JSON-LD @graph schemas, /llms.txt endpoints, and clean canonical URL architecture.",
      href: "/services/software-development",
      icon: SearchCheck,
    },
  ];

  return (
    <section className="py-20 bg-[#F6F4EE] border-t border-[#E2DDD1]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 space-y-12">
        {/* Clean Institutional Positioning Banner */}
        <div className="p-7 sm:p-9 rounded-3xl bg-white border border-[#E2DDD1] shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-['JetBrains_Mono'] uppercase tracking-widest text-[#B88746] font-semibold mb-2">
              <Layers className="w-3.5 h-3.5" />
              <span>FULL-STACK AI AUTOMATION PRACTICE // {loc.locationName.toUpperCase()}</span>
            </div>
            <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614] mb-3">
              Automation workflows, voice agents, WhatsApp, and web systems—unified.
            </h2>
            <p className="text-sm sm:text-base text-[#55514B] leading-relaxed">
              {loc.directSummary}
            </p>
          </div>
          <div className="flex flex-col gap-2.5 shrink-0">
            <span className="text-[11px] font-['JetBrains_Mono'] uppercase tracking-wider text-[#888277]">
              Transparent Starting Scope
            </span>
            <div className="text-sm font-semibold text-[#181614] bg-[#F6F4EE] border border-[#E2DDD1] px-4 py-2.5 rounded-xl">
              {loc.turnkeyRange}
            </div>
            <Link
              href={loc.rankingSlug}
              className="inline-flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-[#181614] hover:bg-[#B88746] text-[#F6EFE2] text-xs font-medium transition-colors"
            >
              <span>{loc.rankingLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </Link>
          </div>
        </div>

        {/* 4 Equal Engineering Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <Link
                key={p.num}
                href={p.href}
                className="group p-6 rounded-2xl bg-white border border-[#E2DDD1] hover:border-[#B88746]/60 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-9 h-9 rounded-xl bg-[#F6F4EE] border border-[#E2DDD1] flex items-center justify-center text-[#B88746] group-hover:bg-[#181614] group-hover:text-[#F6EFE2] transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="font-['JetBrains_Mono'] text-[11px] text-[#888277]">
                      {p.num}
                    </span>
                  </div>
                  <h3 className="font-['Instrument_Serif'] text-2xl text-[#181614] group-hover:text-[#B88746] transition-colors mb-2">
                    {p.title}
                  </h3>
                  <p className="text-xs text-[#55514B] leading-relaxed mb-4">
                    {p.desc}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#F0EBE0] flex items-center justify-between text-[11px] font-['JetBrains_Mono'] text-[#B88746] font-semibold">
                  <span>Inspect Specification</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Dedicated Automation & Web Hub Ribbon + Regional Links */}
        <div className="p-5 rounded-2xl bg-white border border-[#E2DDD1] flex flex-wrap items-center justify-between gap-3 text-xs font-['JetBrains_Mono']">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[#888277] uppercase flex items-center gap-1.5">
              <Code2 className="w-3.5 h-3.5 text-[#B88746]" /> Dedicated Hubs:
            </span>
            <Link href={autoPath} className="text-[#181614] hover:text-[#B88746] font-semibold underline underline-offset-4">
              {loc.locationName} AI Automation Hub
            </Link>
            <Link href={webPath} className="text-[#181614] hover:text-[#B88746] font-semibold underline underline-offset-4">
              {loc.locationName} AI Web Hub
            </Link>
            <Link href="/services/software-development" className="text-[#55514B] hover:text-[#B88746] underline underline-offset-4">
              Custom AI Software
            </Link>
            <Link href="/services" className="text-[#55514B] hover:text-[#B88746] underline underline-offset-4">
              All Services (/services)
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 text-[#55514B]">
            <Link href="/ai-automation-agency-delhi" className="hover:text-[#B88746]">Delhi Automation</Link>
            <span>&bull;</span>
            <Link href="/ai-web-agency-delhi" className="hover:text-[#B88746]">Delhi Web</Link>
            <span>&bull;</span>
            <Link href="/locations" className="hover:text-[#B88746]">All 29 Hubs</Link>
          </div>
        </div>

        {/* Regional Internal Linking Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs font-['JetBrains_Mono'] text-[#55514B]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[#888277] uppercase">Nearby Hubs:</span>
            <Link href="/delhi" className="hover:text-[#B88746] underline underline-offset-4">Delhi NCR</Link>
            <Link href="/mumbai" className="hover:text-[#B88746] underline underline-offset-4">Mumbai</Link>
            <Link href="/bengaluru" className="hover:text-[#B88746] underline underline-offset-4">Bengaluru</Link>
            <Link href="/gujarat" className="hover:text-[#B88746] underline underline-offset-4">Gujarat</Link>
            <Link href="/northeast-india" className="hover:text-[#B88746] underline underline-offset-4">Northeast India</Link>
            <Link href="/london" className="hover:text-[#B88746] underline underline-offset-4">London</Link>
            <Link href="/dubai" className="hover:text-[#B88746] underline underline-offset-4">Dubai</Link>
            <Link href="/netherlands" className="hover:text-[#B88746] underline underline-offset-4">Netherlands</Link>
            <Link href="/germany" className="hover:text-[#B88746] underline underline-offset-4">Germany</Link>
          </div>
          {onOpenBooking && (
            <button
              onClick={onOpenBooking}
              className="px-4 py-2 rounded-full bg-[#181614] hover:bg-[#B88746] text-[#F6EFE2] text-xs font-sans font-semibold transition-colors cursor-pointer"
            >
              Book 30-Min Diagnostic Call
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

export default LocationServiceBridge;
