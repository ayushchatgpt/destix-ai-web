"use client";

import React from "react";
import Image from "next/image";
import { PhoneCall, Zap, ShieldX, Mic, GitBranch, Sparkles } from "lucide-react";

export function HowWeBuild() {
  const pillars = [
    {
      num: "01",
      title: "Answer missed-call windows",
      desc: "Configure 24/7 inbound reception, bilingual Hindi/English or regional dialect switching, and clean human transfer around your team's schedule.",
      icon: PhoneCall,
    },
    {
      num: "02",
      title: "Qualify & book in under 45s",
      desc: "Outbound webhooks dial form & portal leads within 45 seconds—vetting budget, timeline, and placing confirmed meetings onto your calendar.",
      icon: Zap,
    },
    {
      num: "03",
      title: "Eliminate repetitive triage",
      desc: "Automate front-desk FAQs, document intake, invoice/KYC parsing, and CRM logging before your senior closers ever touch the lead.",
      icon: ShieldX,
    },
    {
      num: "04",
      title: "Sub-500ms human cadence",
      desc: "Audited 435ms P50 turn-taking latency with polite interruption handling—so high-ticket callers never sit through robotic two-second pauses.",
      icon: Mic,
    },
    {
      num: "05",
      title: "Install a private n8n OS",
      desc: "Self-hosted Dockerized n8n clusters wiring Meta WhatsApp Cloud API (0% markup), HubSpot, Salesforce, and Zoho inside your own VPC.",
      icon: GitBranch,
    },
    {
      num: "06",
      title: "Ship custom web & AEO",
      desc: "Zero-template Next.js storefronts, interactive WebGL flagships, and structured schema graphs engineered to convert and rank across AI search.",
      icon: Sparkles,
    },
  ];

  return (
    <section id="how-we-build" className="scroll-mt-28 py-16 sm:py-24 bg-[#F6F4EE] relative border-b border-[#E2DDD1]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        {/* Asymmetric Editorial Header + Warm Visual Anchor */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 sm:mb-14">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EDE8DC] border border-[#E2DDD1] text-[11px] font-['JetBrains_Mono'] tracking-[0.2em] text-[#55514B] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
              (06) HOW WE BUILD
            </div>
            <h2 className="font-['Instrument_Serif'] text-4xl sm:text-5xl md:text-6xl text-[#181614] leading-[0.98] mb-4">
              AI built around revenue work, not a chatbot that{" "}
              <span className="italic text-[#B88746]">annoys</span> your customers.
            </h2>
            <p className="text-base sm:text-lg text-[#55514B] leading-relaxed font-normal max-w-xl">
              Most agencies bolt fragile SaaS wrappers onto broken workflows. DestiX AI engineers one hardened acquisition and operations circuit owned completely by your business.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-56 sm:h-64 w-full rounded-3xl overflow-hidden border border-[#E2DDD1] shadow-xs">
              <Image
                src="/images/vintage-telephone.jpg"
                alt="DestiX AI precision voice and enterprise automation craftsmanship"
                width={960}
                height={640}
                sizes="(max-width: 1024px) 100vw, 480px"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Unified 3x2 Segmented Hairline Grid (RapidXAI Architectural Style) */}
        <div className="rounded-3xl bg-white border border-[#E2DDD1] overflow-hidden grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E2DDD1]">
          {pillars.map((item, idx) => {
            const IconComp = item.icon;
            const bottomBorderClass = idx < 3 ? "lg:border-b lg:border-[#E2DDD1]" : "";
            const tabletBorderClass = idx < 4 ? "md:border-b md:border-[#E2DDD1] lg:border-b-0" : "";
            return (
              <div
                key={item.num}
                className={`p-7 sm:p-8 flex flex-col justify-between hover:bg-[#FAF8F4] transition-colors ${bottomBorderClass} ${tabletBorderClass}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-['JetBrains_Mono'] text-xs text-[#888277] font-semibold tracking-wider">
                      {item.num}
                    </span>
                    <IconComp className="w-4 h-4 text-[#B88746]" />
                  </div>

                  <h3 className="font-['Instrument_Serif'] text-2xl sm:text-[26px] text-[#181614] mb-2.5 leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-sm text-[#55514B] leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export const OperatingPrinciples = HowWeBuild;
export default HowWeBuild;
