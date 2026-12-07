"use client";

import React from "react";
import Link from "next/link";
import { PhoneCall, Workflow, Layers, SearchCheck, ArrowUpRight, Check } from "lucide-react";

export function CorePracticeAreas() {
  const practices = [
    {
      num: "01",
      title: "AI Operating System & n8n",
      subtitle: "Self-Hosted Workflows · CRM Sync · 80% Lower Task Cost",
      desc: "Private Dockerized n8n clusters inside your AWS, GCP, or EU VPC synchronizing Meta/Google webhooks, document extraction, WhatsApp alerts, and HubSpot/Salesforce/Zoho pipelines.",
      outcomes: [
        "Eliminate recurring Zapier/Make task overages cleanly",
        "Automated invoice, GST & KYC parsing into SQL/CRM",
        "Zero-loss lead revival & SLA escalation triggers",
      ],
      href: "/services/n8n-automation",
      cta: "Explore AI Operating System",
      icon: Workflow,
    },
    {
      num: "02",
      title: "Sub-500ms Voice Agents",
      subtitle: "Inbound Zero-Hold · <45s Outbound · Wholesale SIP",
      desc: "Carrier-direct conversational agents running over +91 Tata/Airtel PRI, +44 BT, +1 STIR/SHAKEN, +971 TDRA, and +31/+49/+33 EU trunks at audited 435ms P50 turn-taking latency.",
      outcomes: [
        "435ms P50 audited latency (CERN Zenodo DOI 24435851)",
        "Multilingual English, Hindi/Hinglish, Arabic, Dutch, German & French",
        "Wholesale carrier pass-through with 0% software seat tax",
      ],
      href: "/voice-agents",
      cta: "Explore Voice Architecture",
      icon: PhoneCall,
    },
    {
      num: "03",
      title: "Next.js & 3D Websites",
      subtitle: "Zero WordPress · WhatsApp Cloud API · High Conversion",
      desc: "Custom Next.js App Router storefronts and WebGL interactive showcases engineered for speed, brand authority, and instant Meta WhatsApp Cloud API capture (0% message markup).",
      outcomes: [
        "Live public builds: acpdubai.com, birchstays.com, ayanawoods.com",
        "Sub-second SSR performance & structured landing funnels",
        "Direct Meta WhatsApp Cloud API flows with zero markup",
      ],
      href: "/websites",
      cta: "Explore Custom Web Builds",
      icon: Layers,
    },
    {
      num: "04",
      title: "Technical SEO, AEO & GEO",
      subtitle: "Canonical Cleanups · JSON-LD Graphs · AI Visibility",
      desc: "Fix crawl-budget dilution, cannibalization, and broken sitemaps—while deploying Entity @graph schemas, /llms.txt, and JSON APIs built for Google AIO, ChatGPT & Perplexity citations.",
      outcomes: [
        "Canonical hub-and-spoke restructuring eliminating keyword overlap",
        "Machine-readable /llms.txt, /openapi.json & /api/* discovery",
        "White-label technical fulfillment available for partner agencies",
      ],
      href: "/aeo",
      cta: "Explore AEO & GEO Systems",
      icon: SearchCheck,
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-[#131210] text-[#F6EFE2] relative border-b border-[#25221F] bg-dark-grid">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="max-w-3xl mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E1C19] border border-[#332E29] text-[11px] font-['JetBrains_Mono'] tracking-[0.18em] text-[#B88746] mb-3.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
            (03) FOUR CORE ENGINEERING PILLARS
          </div>
          <h2 className="font-['Instrument_Serif'] text-4xl sm:text-5xl md:text-6xl text-[#F6EFE2] leading-[1.0] mb-4">
            Four integrated systems.{" "}
            <span className="italic text-[#B88746]">One sovereign codebase.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#C5BDB1] leading-relaxed font-normal">
            DestiX AI builds end-to-end acquisition and operations automation—combining workflow orchestration, custom web engineering, and sub-500ms voice telephony.
          </p>
        </div>

        {/* Clean 2x2 Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {practices.map((practice) => {
            const IconComponent = practice.icon;
            return (
              <Link
                key={practice.num}
                href={practice.href}
                className="rounded-3xl bg-[#1A1815] border border-[#2D2824] p-6 sm:p-8 flex flex-col justify-between hover:border-[#2563EB]/70 transition-all duration-300 group hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-xl bg-[#23201C] border border-[#3A332E] flex items-center justify-center text-[#B88746] group-hover:text-[#60A5FA] group-hover:border-[#2563EB]/50 transition-colors">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="font-['JetBrains_Mono'] text-xs text-[#888277] font-semibold tracking-wider">
                      PILLAR {practice.num}
                    </span>
                  </div>

                  <h3 className="font-['Instrument_Serif'] text-3xl text-[#F6EFE2] mb-1 leading-tight group-hover:text-white transition-colors">
                    {practice.title}
                  </h3>

                  <div className="text-[11px] font-['JetBrains_Mono'] font-semibold text-[#B88746] uppercase tracking-wider mb-3">
                    {practice.subtitle}
                  </div>

                  <p className="text-sm text-[#C5BDB1] leading-relaxed mb-5 font-normal">
                    {practice.desc}
                  </p>

                  <div className="space-y-2 pt-4 border-t border-[#2D2824] mb-5">
                    {practice.outcomes.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5">
                        <div className="w-4 h-4 rounded-full bg-[#2563EB]/20 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5 text-[#60A5FA]" />
                        </div>
                        <span className="text-xs text-[#A89F93] leading-relaxed">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3.5 border-t border-[#25221F] flex items-center justify-between text-xs font-['JetBrains_Mono'] text-[#F6EFE2] group-hover:text-[#60A5FA] transition-colors">
                  <span>{practice.cta}</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default CorePracticeAreas;
