"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Globe, ShieldCheck, PhoneCall, Building2, Landmark, Crown, Factory } from "lucide-react";

interface Gateway {
  city: string;
  country: string;
  badge: string;
  focus: string;
  did: string;
  compliance: string;
  href: string;
  icon: React.ElementType;
}

export function GlobalTelephonyGateways() {
  const gateways: Gateway[] = [
    {
      city: "Delhi NCR (HQ)",
      country: "India Hub",
      badge: "Connaught Place • Gurugram • Noida",
      focus: "n8n CRM workflows, TRAI DLT +91-11/124/120 voice agents, real estate speed-to-lead & AEO systems.",
      did: "+91 11 / 124 / 120 PRI",
      compliance: "TRAI 140/160 • DPDP 2023",
      href: "/delhi",
      icon: PhoneCall,
    },
    {
      city: "Mumbai & Gujarat",
      country: "India West Hubs",
      badge: "BKC • Pune • GIFT City • Surat",
      focus: "AWS ap-south-1 workflows, MahaRERA & GIFT City fintech pipelines in Marathi, Gujarati, Hindi & English.",
      did: "+91 22 / 79 / 261 SIP",
      compliance: "MahaRERA • TRAI DLT",
      href: "/mumbai",
      icon: Factory,
    },
    {
      city: "United Kingdom",
      country: "London • Mayfair • Canary Wharf",
      badge: "Ofcom & UK GDPR Art. 22",
      focus: "BT/Gamma +44 20 carrier SIP, Reapit/Alto estate automation, fintech KYC & Harley St clinics.",
      did: "+44 (20) Local DIDs",
      compliance: "Ofcom • UK GDPR • TPS",
      href: "/london",
      icon: Crown,
    },
    {
      city: "United States",
      country: "Texas • Miami • NYC • LA",
      badge: "STIR/SHAKEN Level A",
      focus: "Follow Up Boss & Salesforce workflows, HIPAA-ready clinical triage, English & Spanish bilingual voice.",
      did: "+1 212 / 305 / 512 / 214",
      compliance: "FCC TCPA • STIR/SHAKEN A",
      href: "/us",
      icon: Landmark,
    },
    {
      city: "Dubai & UAE",
      country: "United Arab Emirates",
      badge: "DIFC • Downtown • Palm Jumeirah",
      focus: "Off-plan investor callback in <45s, Gulf Arabic/English switching, WhatsApp & 3D WebGL storefronts.",
      did: "+971 (4) UAE DIDs",
      compliance: "TDRA • UAE PDPL",
      href: "/dubai",
      icon: Building2,
    },
    {
      city: "Netherlands & Germany",
      country: "Europe Sovereign Cloud",
      badge: "Amsterdam • Berlin • Munich • Paris",
      focus: "Frankfurt eu-central-1 VPC automation, UWG § 7 & AVG compliance in Dutch, German, French & English.",
      did: "+31 20 • +49 30/89 • +33 1",
      compliance: "EU AI Act Art. 50 • GDPR",
      href: "/europe",
      icon: Globe,
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-[#F6F4EE] border-b border-[#E2DDD1] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DDD1] text-[11px] font-['JetBrains_Mono'] tracking-widest text-[#B88746] mb-4 shadow-xs">
              <Globe className="w-3.5 h-3.5 text-[#B88746]" />
              <span>REGIONAL AUTOMATION &amp; TELEPHONY HUBS</span>
            </div>
            <h2 className="font-['Instrument_Serif'] text-4xl sm:text-5xl md:text-6xl text-[#181614] leading-[0.98]">
              Engineered for regional{" "}
              <span className="italic text-[#B88746]">compliance &amp; carriers.</span>
            </h2>
            <p className="mt-4 text-base text-[#55514B] font-normal leading-relaxed">
              Remote &amp; on-site architecture deployed across 29 canonical hubs with native carrier DIDs, sovereign VPC hosting, and local regulatory compliance.
            </p>
          </div>

          <Link
            href="/locations"
            className="inline-flex items-center gap-2 self-start md:self-end px-6 py-3.5 rounded-full bg-[#181614] hover:bg-[#B88746] text-[#F6F4EE] text-xs font-semibold tracking-tight transition-all duration-300 shadow-sm group shrink-0 whitespace-nowrap"
          >
            <span>View All 29 Regional Hubs</span>
            <ArrowUpRight className="w-4 h-4 text-[#F6F4EE] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gateways.map((g) => {
            const Icon = g.icon;
            return (
              <Link
                key={g.city}
                href={g.href}
                className="group p-7 rounded-3xl bg-white border border-[#E2DDD1] hover:border-[#B88746]/60 transition-all duration-300 hover:shadow-[0_12px_40px_-15px_rgba(24,22,20,0.08)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-[10px] font-['JetBrains_Mono'] uppercase tracking-wider text-[#B88746] bg-[#F6F4EE] px-2.5 py-1 rounded-full border border-[#E2DDD1]">
                      {g.badge}
                    </span>
                    <div className="w-9 h-9 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD1] flex items-center justify-center group-hover:bg-[#B88746] transition-colors shrink-0">
                      <Icon className="w-4 h-4 text-[#181614] group-hover:text-white transition-colors" />
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="text-[11px] font-['JetBrains_Mono'] uppercase tracking-wider text-[#888277]">
                      {g.country}
                    </div>
                    <h3 className="font-['Instrument_Serif'] text-3xl text-[#181614] group-hover:text-[#B88746] transition-colors">
                      {g.city}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-[#55514B] leading-relaxed mb-5 font-normal">
                    {g.focus}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#F0EBE0] space-y-1.5 text-[11px] font-['JetBrains_Mono'] text-[#6E675E]">
                  <div className="flex items-center justify-between gap-2">
                    <span>Trunks:</span>
                    <strong className="text-[#181614] font-medium truncate">{g.did}</strong>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span>Rules:</span>
                    <span className="text-[#181614] inline-flex items-center gap-1 font-medium truncate">
                      <ShieldCheck className="w-3 h-3 text-[#B88746] shrink-0" />
                      {g.compliance}
                    </span>
                  </div>
                  <div className="pt-2 flex items-center gap-1 text-[#B88746] font-semibold group-hover:underline text-xs">
                    <span>Explore {g.city} Services</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Direct Links to Additional Key Regional Hubs */}
        <div className="mt-8 flex flex-wrap items-center gap-2 text-[11px] font-['JetBrains_Mono']">
          <span className="text-[#888277] uppercase mr-1">Direct Regional Pages:</span>
          {[
            { name: "Gujarat (GIFT City)", href: "/gujarat" },
            { name: "Northeast India", href: "/northeast-india" },
            { name: "Bengaluru", href: "/bengaluru" },
            { name: "Texas", href: "/texas" },
            { name: "Miami", href: "/miami" },
            { name: "Netherlands", href: "/netherlands" },
            { name: "Germany", href: "/germany" },
            { name: "Paris", href: "/paris" },
          ].map((hub) => (
            <Link
              key={hub.href}
              href={hub.href}
              className="px-3 py-1 rounded-full bg-white border border-[#E2DDD1] hover:border-[#B88746] text-[#181614] transition-colors"
            >
              {hub.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default GlobalTelephonyGateways;
