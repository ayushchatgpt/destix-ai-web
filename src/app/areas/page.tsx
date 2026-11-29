"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FinalDeploymentFooter from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import {
  MapPin,
  Sparkles,
  ArrowUpRight,
  Building2,
  Activity,
  Layers,
  ChevronRight,
} from "lucide-react";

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
    <div className="min-h-screen bg-[#07090E] text-slate-100 font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      <Header onOpenBooking={() => setBookingOpen(true)} />

      <main className="pt-28 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-mono uppercase tracking-wider mb-6">
            <MapPin className="w-3.5 h-3.5" /> Hyper-Local Telephony Matrix // Micro-Markets
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4 leading-tight">
            Micro-Area AI Voice Telephony Nodes
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed mb-12">
            Explore dedicated enterprise AI voice agent deployments, local carrier interconnects, and industry-specific workflows across Delhi NCR&apos;s most competitive economic corridors.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {areas.map((area, idx) => (
              <Link
                key={idx}
                href={`/areas/${area.slug}`}
                className="p-6 sm:p-8 rounded-2xl border border-slate-800 bg-slate-900/40 hover:border-indigo-500/50 hover:bg-slate-900/70 transition-all group shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-bold">
                      {area.badge}
                    </span>
                    <span className="text-xs font-mono text-slate-500">{area.city}</span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                    {area.name}
                  </h2>
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    {area.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800/60 text-xs font-mono space-y-1.5 text-slate-400">
                  <div><strong className="text-slate-300">Target Focus:</strong> {area.focus}</div>
                  <div><strong className="text-slate-300">Carrier Layer:</strong> <span className="text-emerald-400">{area.telephony}</span></div>
                  <div className="pt-2 flex items-center justify-end gap-1 text-indigo-400 group-hover:translate-x-1 transition-transform">
                    <span>Deploy Area Pipeline</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="p-8 rounded-2xl border border-slate-800 bg-slate-900/30 text-center">
            <h3 className="text-lg font-bold text-white mb-2">Expanding to Additional Metropolitan Nodes</h3>
            <p className="text-xs text-slate-400 max-w-2xl mx-auto leading-relaxed mb-6">
              DestiX AI provisions Tier-1 carrier trunks across 14 major economic metropolitan hubs globally, including Mumbai (BKC, Bandra), Bengaluru (Koramangala, Indiranagar), Hyderabad (HITEC City), London (Mayfair, Canary Wharf), and Texas (Highland Park, Westlake).
            </p>
            <Link
              href="/locations"
              className="inline-flex items-center gap-2 text-xs font-mono text-indigo-400 hover:text-indigo-300 transition-colors"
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
