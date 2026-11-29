"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { FinalDeploymentFooter } from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import { MapPin, ArrowUpRight } from "lucide-react";

export default function AreasIndexPage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  const areas = [
    {
      slug: "connaught-place",
      name: "Connaught Place (CP), New Delhi",
      city: "New Delhi",
      badge: "GLOBAL HQ // CENTRAL BUSINESS DISTRICT",
      desc: "Flagship corporate headquarters, legal advisory desks, and prime institutional financial practices requiring sub-435ms voice parity and 011 landline PRI routing.",
      focus: "Legal Intake, Wealth Desks, Corporate Reception",
      telephony: "+91 11 PRI Trunks via Tata Telecommunications",
    },
    {
      slug: "cyber-city-gurgaon",
      name: "DLF Cyber City, Gurugram",
      city: "Gurugram / NCR",
      badge: "TECH ENTERPRISE & FORTUNE 500",
      desc: "Cyber Hub and DLF Phase 2 enterprise tech corridors. Sub-45s inbound/outbound telecalling for B2B SaaS demo scheduling and corporate front-desk automation.",
      focus: "Enterprise SaaS, IT Consulting, High-Ticket B2B",
      telephony: "+91 124 PRI Trunks via Airtel Enterprise",
    },
    {
      slug: "golf-course-road",
      name: "Golf Course Road & Extension, Gurugram",
      city: "Gurugram / NCR",
      badge: "LUXURY REAL ESTATE CORRIDOR",
      desc: "The epicentre of ultra-luxury Indian residential real estate (DLF Camellias, Magnolias, Privana, M3M). Automated outbound qualification for ₹5 Cr to ₹50 Cr+ property inquiries.",
      focus: "Luxury Real Estate, Private Wealth, Site Visits",
      telephony: "Sub-45s Webhook Intercept & WhatsApp Gate Pass",
    },
    {
      slug: "sector-62-noida",
      name: "Sector 62 & Expressway, Noida",
      city: "Noida / NCR",
      badge: "IT PARKS, BPO & HEALTHCARE",
      desc: "Noida high-rise commercial corridors, BPO lead qualification engines, and multi-specialty clinical appointment triage with 24/7 bilingual phone receptionist pipelines.",
      focus: "Hospital Patient Triage, BPO Automation, IT Services",
      telephony: "+91 120 Local Landline & DLT Virtual DIDs",
    },
    {
      slug: "aerocity",
      name: "Aerocity & Worldmark, New Delhi",
      city: "New Delhi",
      badge: "HOSPITALITY & GLOBAL TRADE",
      desc: "International hospitality flagships, luxury hotel concierge desks, and multinational trade offices requiring 24/7 multilingual guest booking and VIP inquiry routing.",
      focus: "Luxury Hospitality, VIP Concierge, Corporate Suites",
      telephony: "Multilingual Code-Switching (English, Hindi, Arabic)",
    },
    {
      slug: "greater-kailash",
      name: "Greater Kailash & South Delhi",
      city: "South Delhi",
      badge: "CLINICAL TRIAGE & ULTRA-HNW",
      desc: "South Delhi aesthetic clinics, private dental practices, and boutique advisory firms needing zero-hold phone answering and automated calendar synchronization.",
      focus: "Aesthetic Clinics, Dental Practices, High-Ticket Consultations",
      telephony: "HIPAA-Aligned Cal.com / Google Calendar 2-Way Sync",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#181614] flex flex-col selection:bg-[#B88746]/20 font-sans">
      <Header onOpenBooking={() => setBookingOpen(true)} />

      <main className="flex-1 pt-32 pb-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAE6DD] border border-[#DCD6C9] text-xs font-['JetBrains_Mono'] text-[#B88746] font-semibold uppercase tracking-wider mb-6">
            <MapPin className="w-3.5 h-3.5 text-[#B88746]" /> Hyper-Local Telephony Matrix // Micro-Markets
          </div>

          <h1 className="font-['Instrument_Serif'] text-4xl sm:text-6xl md:text-7xl text-[#181614] tracking-tight leading-[1.05] mb-6">
            Micro-Area AI Voice <span className="italic text-[#B88746]">Telephony Nodes</span>
          </h1>
          <p className="text-lg sm:text-xl text-[#55514B] max-w-3xl leading-relaxed font-normal mb-12">
            Explore dedicated enterprise AI voice agent deployments, local carrier interconnects, and industry-specific workflows across Delhi NCR&apos;s most competitive economic corridors.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {areas.map((area, idx) => (
              <Link
                key={idx}
                href={`/areas/${area.slug}`}
                className="p-6 sm:p-8 rounded-2xl border border-[#E2DDD1] bg-white hover:border-[#B88746] transition-all group shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-['JetBrains_Mono'] px-2.5 py-0.5 rounded-full bg-[#EDE9E0] text-[#B88746] font-bold">
                      {area.badge}
                    </span>
                    <span className="text-xs font-['JetBrains_Mono'] text-[#888277]">{area.city}</span>
                  </div>

                  <h2 className="font-['Instrument_Serif'] text-2xl sm:text-3xl text-[#181614] mb-2 group-hover:text-[#B88746] transition-colors">
                    {area.name}
                  </h2>
                  <p className="text-sm text-[#55514B] leading-relaxed mb-6 font-normal">
                    {area.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E2DDD1] text-xs font-['JetBrains_Mono'] space-y-1.5 text-[#888277]">
                  <div><strong className="text-[#181614]">Target Focus:</strong> {area.focus}</div>
                  <div><strong className="text-[#181614]">Carrier Layer:</strong> <span className="text-[#B88746] font-medium">{area.telephony}</span></div>
                  <div className="pt-2 flex items-center justify-end gap-1 text-[#B88746] font-medium group-hover:translate-x-1 transition-transform">
                    <span>Deploy Area Pipeline</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="p-8 sm:p-10 rounded-2xl border border-[#E2DDD1] bg-white shadow-sm text-center">
            <h3 className="font-['Instrument_Serif'] text-2xl sm:text-3xl text-[#181614] mb-3">
              Expanding to Additional Metropolitan Nodes
            </h3>
            <p className="text-xs sm:text-sm text-[#55514B] max-w-2xl mx-auto leading-relaxed mb-6 font-normal">
              DestiX AI provisions Tier-1 carrier trunks across 14 major economic metropolitan hubs globally, including Mumbai (BKC, Bandra), Bengaluru (Koramangala, Indiranagar), Hyderabad (HITEC City), London (Mayfair, Canary Wharf), and Texas (Highland Park, Westlake).
            </p>
            <Link
              href="/locations"
              className="inline-flex items-center gap-2 text-xs font-['JetBrains_Mono'] text-[#B88746] hover:text-[#181614] font-medium transition-colors"
            >
              <span>Explore All 14 Global Metropolitan Hubs</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </main>

      <FinalDeploymentFooter />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
