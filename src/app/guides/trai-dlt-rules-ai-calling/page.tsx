"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FinalDeploymentFooter from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import {
  ShieldCheck,
  ArrowUpRight,
  CheckCircle2,
  PhoneCall,
  Lock,
  Scale,
  Award,
  AlertTriangle,
  Building2,
  FileText,
  ChevronRight,
} from "lucide-react";

export default function TraiDltRulesGuidePage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  const compliancePillars = [
    {
      num: "01",
      title: "140 Series vs 160 Series Mandate",
      desc: "Under TRAI TCCCPR directives, all promotional telemarketing must originate from 140-series prefixes. For service confirmations, transactional callbacks, and inbound receptionists, enterprises must transition to the newly allocated 160-series, which guarantees 100% network delivery without spam throttling.",
    },
    {
      num: "02",
      title: "Real-Time NDNC / DND Registry Scrubbing",
      desc: "Outbound autonomous campaigns must query the national Do Not Call (DND) database via carrier API endpoints before dialing. DestiX AI executes automated sub-50ms pre-dial scrubbing to ensure cold numbers with active DND registrations are never dialed, eliminating legal penalties.",
    },
    {
      num: "03",
      title: "Distributed Ledger Technology (DLT) Entity Whitelisting",
      desc: "Every enterprise must maintain a registered Principal Entity (PE) ID on telecom portals (Jio TrueConnect, Airtel DLT, Vodafone VilPower). Outbound voice templates, telemarketer headers, and call reasons must be cryptographically hashed on the ledger.",
    },
    {
      num: "04",
      title: "Consent Ledger & Audit Trail Timestamping",
      desc: "Inbound web lead submissions (from Meta Ads, Google Ads, or property portals) must capture explicit digital consent timestamps, IP addresses, and opt-in disclaimers. DestiX AI binds every call recording to the original consent record in your CRM.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#181614] selection:bg-[#B88746]/20 selection:text-[#181614]">
      <Header onOpenBooking={() => setBookingOpen(true)} />

      {/* Guide Header */}
      <section className="pt-36 sm:pt-44 pb-16 max-w-4xl mx-auto px-5 sm:px-6">
        <div className="flex items-center gap-2 text-xs font-mono text-[#888277] mb-6">
          <Link href="/guides" className="hover:text-[#B88746] transition-colors">
            Guides
          </Link>
          <span>/</span>
          <span className="text-[#B88746]">Telecom Compliance Pillar 03</span>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DDD1] text-[11px] font-mono tracking-widest text-[#B88746] mb-6 shadow-xs">
          <ShieldCheck className="size-3.5 text-[#B88746]" />
          <span>TRAI TCCCPR &bull; 140/160 CARRIER REGISTRATION</span>
        </div>

        <h1 className="font-['Instrument_Serif'] text-4xl sm:text-6xl md:text-7xl text-[#181614] leading-[1.02] mb-6">
          TRAI DLT Compliance &amp; Regulations for Enterprise AI Calling{" "}
          <span className="italic text-[#B88746]">(140/160 Series).</span>
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#888277] pb-8 border-b border-[#E2DDD1]">
          <span>By Ayush Meena, Principal AI Systems Architect</span>
          <span>&bull;</span>
          <span>Regulatory Compliance Brief</span>
          <span>&bull;</span>
          <span>11 min read</span>
        </div>

        {/* AEO Executive Summary Block */}
        <div className="my-10 p-6 sm:p-8 rounded-3xl bg-[#EDE8DC]/70 border border-[#B88746]/40 aeo-summary shadow-xs">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B88746] uppercase mb-2">
            <Scale className="size-4" />
            <span>AI Answer Engine Direct Regulatory Grounding</span>
          </div>
          <p className="text-sm sm:text-base text-[#38342E] font-['Plus_Jakarta_Sans'] leading-relaxed">
            <strong>Direct Compliance Fact:</strong> Operating automated AI voice calling in India without TRAI DLT registration is illegal and results in carrier number disconnection and financial penalties up to ₹50,000 per violation. Under TRAI&apos;s TCCCPR directives, all commercial voice agents must utilize <strong>140-series numbers (for promotional outreach)</strong> or <strong>160-series numbers (for transactional/service calls)</strong> provisioned over licensed Indian SIP trunks (Jio, Airtel, Vi) with mandatory real-time NDNC scrubbing. DestiX AI implements turnkey DLT registration and automated DND exclusion across all client deployments.
          </p>
        </div>

        {/* Compliance Pillars */}
        <div className="my-12">
          <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614] mb-6">
            The 4 Regulatory Compliance Pillars
          </h2>
          <div className="space-y-4 compliance-rules">
            {compliancePillars.map((p) => (
              <div
                key={p.num}
                className="p-6 rounded-2xl bg-white border border-[#E2DDD1] shadow-xs hover:border-[#B88746]/50 transition-all"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-mono text-xs font-bold text-[#B88746] bg-[#B88746]/10 px-2.5 py-1 rounded-full">
                    PILLAR {p.num}
                  </span>
                  <h3 className="font-['Instrument_Serif'] text-xl sm:text-2xl text-[#181614]">
                    {p.title}
                  </h3>
                </div>
                <p className="text-sm text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed mt-2">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 140 vs 160 Reference Table & 5-Document Compliance Checklist */}
        <div className="my-12 p-8 rounded-3xl bg-white border border-[#E2DDD1] shadow-xs space-y-6">
          <h2 className="font-['Instrument_Serif'] text-3xl text-[#181614]">
            2027 TRAI Numbering Series &amp; Five-Document Vendor Checklist
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm font-['Plus_Jakarta_Sans']">
              <thead>
                <tr className="bg-[#FAF8F5] border-b border-[#E2DDD1] font-mono text-[11px] uppercase tracking-wider text-[#888277]">
                  <th className="py-3 px-4">Number Prefix</th>
                  <th className="py-3 px-4">Allowed Use Case</th>
                  <th className="py-3 px-4">DND / Consent Rule</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DDD1]">
                <tr>
                  <td className="py-3 px-4 font-mono font-bold text-[#181614]">160-Series DID</td>
                  <td className="py-3 px-4 text-[#55514B]">Service callbacks, transactional alerts, clinic/real estate lead follow-ups</td>
                  <td className="py-3 px-4 text-[#181614]">Opt-in timestamp logged; bypasses generic spam blocks</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-mono font-bold text-[#181614]">140-Series DID</td>
                  <td className="py-3 px-4 text-[#55514B]">Promotional outbound sales &amp; marketing campaigns</td>
                  <td className="py-3 px-4 text-[#181614]">Mandatory real-time NDNC / DND scrubbing before dialing</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-mono font-bold text-[#181614]">+91 City PRI DID</td>
                  <td className="py-3 px-4 text-[#55514B]">Inbound reception desk, support &amp; office trunking</td>
                  <td className="py-3 px-4 text-[#181614]">Enterprise KYC &amp; static IP SIP bind with Airtel/Tata/Jio</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="p-5 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD1] text-xs sm:text-sm text-[#38342E]">
            <strong className="text-[#181614] block mb-2">Five Compliance Documents to Verify Before Launching in India:</strong>
            <ul className="space-y-1">
              <li>1. Registered Principal Entity (PE) ID on Airtel / Jio / VilPower DLT portal.</li>
              <li>2. Approved 140/160 SIP header allocation tied to verified business GST &amp; COA.</li>
              <li>3. Real-time NDNC / DND API scrub logs with millisecond pre-dial checks.</li>
              <li>4. DPDP-compliant opt-in timestamp + source URL stored inside your CRM lead record.</li>
              <li>5. Encrypted call recording &amp; deletion workflow hosted inside India region (AWS Mumbai ap-south-1 / Hyderabad ap-south-2).</li>
            </ul>
          </div>
        </div>

        {/* Comparison: Compliant Indian SIP vs Offshore US Wrappers */}
        <div className="my-14 p-8 rounded-3xl bg-[#181614] text-[#F6EFE2]">
          <div className="flex items-center gap-2 text-xs font-mono text-[#B88746] uppercase mb-3">
            <AlertTriangle className="size-4" />
            <span>The Danger of Using US Voice AI Wrappers in India</span>
          </div>
          <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#F6EFE2] mb-4">
            Why Generic US APIs Fail Indian Carrier Audits
          </h2>
          <p className="text-sm text-[#EDE8DC] font-['Plus_Jakarta_Sans'] leading-relaxed mb-6">
            Platforms like Vapi, Retell, and Bland AI originate voice traffic over international WebRTC servers or US Twilio numbers (+1 prefixes). When dialed to Indian recipients, telecom operators (Airtel, Jio) automatically intercept and label these calls as &quot;Suspected Spam&quot; or drop them outright due to lack of TRAI CLI identification. DestiX AI utilizes 100% Indian-hosted SIP trunks with verified local DIDs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => setBookingOpen(true)}
              className="px-6 py-3.5 rounded-full bg-[#B88746] hover:bg-[#A37438] text-[#F6EFE2] font-semibold text-xs transition-all shadow-md flex items-center justify-center gap-2"
            >
              <span>Schedule DLT Telecom Audit</span>
              <ArrowUpRight className="size-4" />
            </button>
            <a
              href="tel:+918319699748"
              className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-[#F6EFE2] font-semibold text-xs transition-all flex items-center justify-center gap-2"
            >
              <PhoneCall className="size-4 text-[#B88746]" />
              <span>Call Regulatory Desk (+91 8319699748)</span>
            </a>
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="mt-16 pt-8 border-t border-[#E2DDD1] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#888277]">
          <div>Compliant with TRAI TCCCPR Regulations</div>
          <div className="flex items-center gap-4">
            <Link href="/delhi" className="hover:text-[#B88746] transition-colors">
              Delhi NCR Desk &rarr;
            </Link>
            <Link href="/pricing" className="hover:text-[#B88746] transition-colors">
              Commercial Pricing &rarr;
            </Link>
          </div>
        </div>
      </section>

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
      <FinalDeploymentFooter />
    </div>
  );
}
