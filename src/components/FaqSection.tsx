"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "Do you only build AI voice agents?",
      a: "No. DestiX AI is a full-stack enterprise AI automation agency. Alongside sub-500ms voice agents, we engineer self-hosted n8n CRM workflows, official Meta WhatsApp Business Cloud API systems (with 0% message markup), custom Next.js & Three.js conversion websites, and technical AEO/GEO architectures. Voice agents simply serve as the highest-converting speed-to-lead entry point.",
    },
    {
      q: "Where is DestiX AI based, and how do you deliver globally?",
      a: "DestiX AI is headquartered in Connaught Place, New Delhi, directed by Principal AI Systems Architect Ayush Meena and our dedicated engineering team. We operate globally via remote and on-site engineering—deploying local SIP trunks, sovereign VPC clusters (Mumbai ap-south-1, Frankfurt eu-central-1, London, and US AWS), and CRM/WhatsApp systems across India, UK, US, UAE, France, Netherlands, and Germany.",
    },
    {
      q: "What packages and pricing models do you offer?",
      a: "We structure transparent tiers across mid-market pilots and full enterprise rollouts: Production AI Pilot Sprints start at ₹25,000 ($1,500 / €1,500) for one live workflow or voice pipeline inside 10 days (100% credited toward full rollout); Workflow & WhatsApp Growth Systems run ₹25,000–₹60,000/month ($1,800–$3,800/mo); full Enterprise Voice, CRM & Sovereign Web architectures start at ₹2,50,000+ ($5,000+ / €5,000+); and Technical AEO sprints start at ₹50,000 ($2,500). Ongoing telephony runs at wholesale pass-through (~₹3.50–₹5.50/min India, ~$0.065/min US, £0.045–£0.065/min UK, €0.035–€0.049/min EU).",
    },
    {
      q: "How is DestiX AI's 435ms voice latency verified?",
      a: "Our voice stack runs Silero VAD, streaming STT, LPU inference (Groq / Llama-3.3), and Cartesia Sonic over regional SIP trunks with zero multi-tenant proxy overhead. Our full synthetic benchmark evaluating 524,000 calls is published openly on GitHub and archived under CERN Zenodo DOI 10.5281/zenodo.24435851.",
    },
    {
      q: "Who owns the code, prompts, workflows, and customer data?",
      a: "Your organization retains 100% ownership of source code, n8n workflow JSONs, prompts, vector databases, and phone numbers—deployed directly inside your own AWS, GCP, or European sovereign VPC (including Frankfurt eu-central-1 and Mumbai ap-south-1) with zero recurring vendor lock-in.",
    },
    {
      q: "How does your n8n, WhatsApp, and CRM automation connect to existing tools?",
      a: "We wire bi-directional webhooks across HubSpot, Salesforce, Zoho CRM, LeadSquared, Follow Up Boss, GoHighLevel, Shopify, Practo, and Google Calendar. When a buyer submits a Meta or portal form, n8n enriches the lead, dials them in under 45 seconds, dispatches a WhatsApp brochure or calendar pass within seconds, and logs structured notes cleanly to your CRM.",
    },
    {
      q: "Do you build custom websites and fix technical SEO/AEO too?",
      a: "Yes. We build zero-template Next.js App Router and Three.js WebGL flagships—with live deployments such as acpdubai.com, birchstays.com, and ayanawoods.com—paired with canonical URL architecture, connected JSON-LD @graph schemas, /llms.txt feeds, and agent JSON endpoints.",
    },
    {
      q: "Who works directly on our architecture?",
      a: "You work directly with Founder & Principal AI Systems Architect Ayush Meena and our core engineering pod—without junior account-manager handoffs or offshore template delegation. Every custom build must clear a written 5x 12-month ROI hurdle prior to kickoff.",
    },
  ];

  return (
    <section id="faq" className="py-16 sm:py-20 bg-[#F6F4EE] relative border-b border-[#E2DDD1]">
      <div className="max-w-4xl mx-auto px-5 sm:px-6">
        <div className="text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EDE8DC] border border-[#E2DDD1] text-[11px] font-['JetBrains_Mono'] tracking-[0.2em] text-[#55514B] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B88746]" />
            (09) ARCHITECTURE &amp; COMMERCIAL FAQ
          </div>
          <h2 className="font-['Instrument_Serif'] text-4xl sm:text-5xl md:text-6xl text-[#181614] leading-[1.0] mb-4">
            Frequently asked{" "}
            <span className="italic text-[#B88746]">questions.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#55514B] leading-relaxed max-w-xl mx-auto font-normal">
            Straight answers on our AI automation stack, voice latency verification, published packages, and IP ownership.
          </p>
        </div>

        <div className="space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-white border border-[#E2DDD1] overflow-hidden transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 group cursor-pointer"
                >
                  <span className="font-['Instrument_Serif'] text-xl sm:text-2xl text-[#181614] group-hover:text-[#B88746] transition-colors">
                    {faq.q}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#F6F4EE] border border-[#E2DDD1] flex items-center justify-center shrink-0 text-[#181614]">
                    {isOpen ? <Minus className="w-4 h-4 text-[#B88746]" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-sm sm:text-base text-[#55514B] leading-relaxed border-t border-[#E2DDD1]/60 pt-4 font-normal">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FaqSection;
