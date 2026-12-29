"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FinalDeploymentFooter from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import { FullRegionalHubProfile } from "@/data/locations";
import LocationServiceBridge from "@/components/locations/LocationServiceBridge";
import { getLocationAutomationPath, getLocationWebPath } from "@/data/locationSpokes";
import {
  MapPin,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  PhoneCall,
  Cpu,
  Globe,
  Bot,
  MessageSquare,
  Plus,
  Minus,
  Layers,
  Award,
} from "lucide-react";

export function RegionalHubTemplate({ profile }: { profile: FullRegionalHubProfile }) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const cityKey = profile.slug.replace(/^\//, "");
  const autoPath = getLocationAutomationPath(cityKey);
  const webPath = getLocationWebPath(cityKey);

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#181614] selection:bg-[#B88746]/20 selection:text-[#181614]">
      <Header onOpenBooking={() => setBookingOpen(true)} />

      {/* Hero Section */}
      <section className="pt-32 sm:pt-40 pb-14 max-w-6xl mx-auto px-5 sm:px-6">
        <div className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DDD1] text-[11px] font-mono tracking-widest text-[#B88746] shadow-xs">
              <MapPin className="size-3.5 text-[#B88746]" />
              <span className="font-semibold text-[#181614]">{profile.badge}</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#181614] text-[#F6EFE2] text-[11px] font-mono tracking-wide">
              <span className="w-2 h-2 rounded-full bg-[#B88746] animate-pulse" />
              <span>Wholesale Carrier: {profile.wholesaleRate} &bull; {profile.turnkeyRange}</span>
            </div>
          </div>

          <h1 className="font-['Instrument_Serif'] text-4xl sm:text-6xl md:text-7xl lg:text-[82px] text-[#181614] leading-[0.96] tracking-tight mb-6">
            {profile.h1}{" "}
            <span className="italic text-[#B88746]">{profile.h1Highlight}</span>
          </h1>

          <p className="text-base sm:text-lg text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed max-w-3xl mb-8">
            {profile.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 mb-12">
            <button
              onClick={() => setBookingOpen(true)}
              className="px-7 py-3.5 rounded-full bg-[#181614] hover:bg-[#B88746] text-[#F6F4EE] font-semibold text-sm transition-all duration-300 shadow-md inline-flex items-center gap-2 group whitespace-nowrap cursor-pointer"
            >
              <span>Book {profile.locationName} Architecture Call</span>
              <ArrowUpRight className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
            <Link
              href="/studio"
              className="px-7 py-3.5 rounded-full bg-white border border-[#E2DDD1] hover:border-[#B88746] text-[#181614] font-semibold text-sm transition-all duration-300 inline-flex items-center gap-2 shadow-xs whitespace-nowrap"
            >
              <PhoneCall className="size-4 text-[#B88746]" />
              <span>Test Live Voice Studio</span>
            </Link>
            <Link
              href={profile.rankingSlug}
              className="px-5 py-3.5 rounded-full bg-[#EDE8DC]/80 hover:bg-[#EDE8DC] border border-[#E2DDD1] text-[#181614] font-medium text-xs font-mono transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>Compare Regional Providers &rarr;</span>
            </Link>
          </div>
        </div>

        {/* Crisp 45–65 Word AI Direct Answer Block */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#EDE8DC]/75 border border-[#B88746]/35 shadow-xs aeo-direct-answer">
          <div className="flex items-center gap-2 mb-2.5 text-[11px] font-mono tracking-widest uppercase text-[#B88746] font-semibold">
            <Award className="size-4 text-[#B88746]" />
            <span>Sovereign Engineering Summary &bull; {profile.locationName}</span>
          </div>
          <p className="text-sm sm:text-base text-[#2F2B26] font-['Plus_Jakarta_Sans'] leading-relaxed">
            {profile.directSummary}
          </p>
        </div>
      </section>

      {/* Regional Telemetry & Compliance Strip */}
      <section className="py-12 bg-white border-y border-[#E2DDD1]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {profile.localSpecs.map((spec) => (
              <div key={spec.label} className="p-5 rounded-2xl bg-[#F6F4EE]/70 border border-[#E2DDD1]">
                <div className="text-[10px] font-mono uppercase tracking-widest text-[#B88746] font-semibold mb-1">
                  {spec.label}
                </div>
                <div className="font-['Instrument_Serif'] text-2xl text-[#181614] mb-1">
                  {spec.value}
                </div>
                <p className="text-xs text-[#55514B] leading-relaxed">{spec.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Core Service Pillars Matrix */}
      <section className="py-20 sm:py-24 max-w-6xl mx-auto px-5 sm:px-6">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-mono text-[#B88746] tracking-wider uppercase">
            Four Integrated Engineering Lines
          </span>
          <h2 className="font-['Instrument_Serif'] text-4xl sm:text-5xl text-[#181614] mt-2">
            Full-Stack AI Automation &amp; Voice Infrastructure
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {profile.capabilities.map((cap, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-white border border-[#E2DDD1] hover:border-[#B88746]/60 transition-all shadow-xs"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-mono tracking-wider uppercase text-[#B88746] bg-[#F6F4EE] px-2.5 py-1 rounded-full border border-[#E2DDD1]">
                  {cap.tag}
                </span>
                <span className="font-mono text-sm font-semibold text-[#181614]">{cap.metric}</span>
              </div>
              <h3 className="font-['Instrument_Serif'] text-2xl sm:text-3xl text-[#181614] mb-1">
                {cap.title}
              </h3>
              <div className="text-xs font-mono text-[#888277] mb-3">{cap.subtitle}</div>
              <p className="text-sm text-[#55514B] leading-relaxed">{cap.desc}</p>
            </div>
          ))}
        </div>

        {/* Service Matrix Cross Links */}
        <div className="mt-10 p-6 rounded-2xl bg-[#131210] text-[#F6EFE2] flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs font-mono uppercase tracking-wider text-[#B88746]">
            Direct Service Blueprints for {profile.locationName}:
          </div>
          <div className="flex flex-wrap gap-3 text-xs font-medium">
            <Link href={autoPath} className="px-3.5 py-1.5 rounded-full bg-[#B88746] text-[#181614] font-semibold hover:bg-[#C99756] transition-colors">
              {profile.locationName} AI Automation
            </Link>
            <Link href={webPath} className="px-3.5 py-1.5 rounded-full bg-[#B88746] text-[#181614] font-semibold hover:bg-[#C99756] transition-colors">
              {profile.locationName} AI Web Agency
            </Link>
            <Link href="/services/n8n-automation" className="px-3.5 py-1.5 rounded-full bg-[#1E1C19] border border-[#332E29] hover:border-[#B88746] transition-colors">
              n8n &amp; CRM Automation
            </Link>
            <Link href="/services/software-development" className="px-3.5 py-1.5 rounded-full bg-[#1E1C19] border border-[#332E29] hover:border-[#B88746] transition-colors">
              Custom AI Software
            </Link>
            <Link href="/websites" className="px-3.5 py-1.5 rounded-full bg-[#1E1C19] border border-[#332E29] hover:border-[#B88746] transition-colors">
              Custom Next.js &amp; 3D Web
            </Link>
            <Link href="/services/voice-agents" className="px-3.5 py-1.5 rounded-full bg-[#1E1C19] border border-[#332E29] hover:border-[#B88746] transition-colors">
              Sub-500ms Voice Agents
            </Link>
            <Link href="/services" className="px-3.5 py-1.5 rounded-full bg-[#1E1C19] border border-[#332E29] hover:border-[#B88746] transition-colors">
              All Services (/services)
            </Link>
          </div>
        </div>
      </section>

      {/* Regional Business Corridors */}
      <section className="py-20 bg-white border-y border-[#E2DDD1]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-mono text-[#B88746] tracking-wider uppercase">
              Active Regional Corridors
            </span>
            <h2 className="font-['Instrument_Serif'] text-4xl sm:text-5xl text-[#181614] mt-2">
              Industries &amp; Commercial Zones Served
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {profile.corridors.map((c, i) => (
              <div
                key={i}
                className="p-6 rounded-3xl bg-[#F6F4EE]/60 border border-[#E2DDD1] flex flex-col justify-between"
              >
                <div>
                  <div className="text-[11px] font-mono text-[#B88746] mb-2 uppercase tracking-wider font-semibold">
                    {c.focus}
                  </div>
                  <h3 className="font-['Instrument_Serif'] text-2xl text-[#181614] mb-3">
                    {c.name}
                  </h3>
                  <p className="text-sm text-[#55514B] leading-relaxed mb-6">{c.desc}</p>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#181614]">
                  <CheckCircle2 className="size-4 text-[#B88746]" />
                  <span>{profile.didCode} Ready</span>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {profile.verticalFocus.map((v, i) => (
              <div key={i} className="p-6 rounded-2xl bg-[#FAF8F4] border border-[#E2DDD1]">
                <div className="text-[10px] font-mono uppercase tracking-widest text-[#888277] mb-1">
                  {v.location}
                </div>
                <h3 className="font-['Instrument_Serif'] text-2xl text-[#181614] mb-2">{v.title}</h3>
                <p className="text-xs sm:text-sm text-[#55514B] leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Regional FAQ Section */}
      <section className="py-20 sm:py-24 max-w-4xl mx-auto px-5 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-xs font-mono text-[#B88746] tracking-wider uppercase">
            Regional Compliance &amp; Engineering FAQ
          </span>
          <h2 className="font-['Instrument_Serif'] text-4xl sm:text-5xl text-[#181614] mt-2">
            Common Questions in <span className="italic text-[#B88746]">{profile.locationName}.</span>
          </h2>
        </div>

        <div className="space-y-4">
          {profile.faqs.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-white border border-[#E2DDD1] overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 group cursor-pointer"
                >
                  <span className="font-['Instrument_Serif'] text-2xl text-[#181614] group-hover:text-[#B88746] transition-colors">
                    {faq.q}
                  </span>
                  <div className="size-8 rounded-full bg-[#F6F4EE] border border-[#E2DDD1] flex items-center justify-center shrink-0 text-[#181614]">
                    {isOpen ? <Minus className="size-4 text-[#B88746]" /> : <Plus className="size-4" />}
                  </div>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-sm sm:text-base text-[#55514B] leading-relaxed border-t border-[#E2DDD1]/60 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <LocationServiceBridge locationKey={cityKey} onOpenBooking={() => setBookingOpen(true)} />
      <FinalDeploymentFooter onOpenBooking={() => setBookingOpen(true)} />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}

export default RegionalHubTemplate;
