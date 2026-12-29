"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import VoiceDemoConsole from "@/components/VoiceDemoConsole";
import BookingModal from "@/components/BookingModal";
import { ArrowLeft, MessageSquare } from "lucide-react";

function StudioContent() {
  const searchParams = useSearchParams();
  const initialAgentId = searchParams?.get("agent") || undefined;
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0C0A09] text-[#F6EFE2] flex flex-col font-sans selection:bg-[#B88746]/20">
      {/* Studio Top Navigation Bar */}
      <header className="h-16 border-b border-[#2D2824] bg-[#131210]/90 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between sticky top-0 z-50 gap-3">
        <div className="flex items-center gap-3 sm:gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs font-mono text-[#888277] hover:text-[#F6EFE2] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Return to DestiX AI</span>
          </Link>
          <div className="h-4 w-[1px] bg-[#2D2824]" />
          <div className="flex items-center gap-2 font-serif text-sm font-bold text-[#F6EFE2]">
            <span>DestiX Voice Agent Studio</span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-[#1C1917] border border-[#2D2824] text-[#B88746] text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Engine: DestiX Sovereign Live Audio v4</span>
          </div>
          <a
            href="https://wa.me/918319699748?text=Hi%20Ayush%2C%20I%20just%20tested%20DestiX%20Voice%20Studio%20and%20want%20this%20for%20my%20business."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl bg-[#25D366] hover:bg-[#20BA5C] text-[#0C0A09] font-bold text-xs transition-all cursor-pointer shadow-xs"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>WhatsApp Ayush</span>
          </a>
          <button
            onClick={() => setBookingOpen(true)}
            className="px-3 sm:px-4 py-2 rounded-xl bg-gradient-to-r from-[#B88746] to-[#D4A373] text-[#0C0A09] font-bold text-xs hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-md"
          >
            Deploy For Your Business
          </button>
        </div>
      </header>

      {/* Embedded Full Studio Console matching Website Style */}
      <div className="flex-1">
        <VoiceDemoConsole
          initialAgentId={initialAgentId}
          onOpenBooking={() => setBookingOpen(true)}
        />
      </div>

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}

export default function StudioPage() {
  return (
    <>
      <Suspense fallback={<div className="min-h-[80vh] bg-[#0C0A09]" />}>
        <StudioContent />
      </Suspense>

      {/* SSR-Rendered Voice Studio Latency Methodology & Scenarios (outside Suspense so Googlebot/LLM crawlers always see H1 + full copy) */}
      <section className="border-t border-[#2D2824] bg-[#131210] text-[#F6EFE2] py-16 px-5 sm:px-6 font-sans">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mb-10">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#B88746] block mb-2">
              LIVE WEBRTC VOICE BENCHMARK // 435MS P50 LATENCY
            </span>
            <h1 className="font-['Instrument_Serif'] text-3xl sm:text-5xl text-[#F6EFE2] mb-4">
              DestiX AI Live Voice Demo Studio (2027 Production Engine)
            </h1>
            <p className="text-sm sm:text-base text-[#C5BDB1] leading-relaxed">
              Audition DestiX AI&apos;s sub-500ms conversational voice agents directly in your browser over encrypted WebRTC audio. Each preset mirrors a live enterprise deployment across luxury real estate, private clinics, D2C order confirmation, and B2B reception—complete with sub-200ms barge-in interruption handling and multilingual code-switching across English, Hindi, Hinglish, Marathi, Arabic, and French.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs sm:text-sm text-[#A89F93] mb-10">
            <div className="p-6 rounded-2xl bg-[#1A1815] border border-[#2D2824]">
              <h2 className="font-['Instrument_Serif'] text-2xl text-[#F6EFE2] mb-2">1. Real Estate Speed-to-Lead</h2>
              <p className="leading-relaxed">
                Qualifies Meta/Google property leads in under 45 seconds across Delhi NCR, Mumbai, Dubai, and London—capturing budget, configuration, and booking site visits directly into HubSpot, Salesforce, or LeadSquared.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#1A1815] border border-[#2D2824]">
              <h2 className="font-['Instrument_Serif'] text-2xl text-[#F6EFE2] mb-2">2. Clinic &amp; Patient Triage</h2>
              <p className="leading-relaxed">
                Answers inbound patient calls 24/7 with zero hold music, handles appointment rescheduling, backfills cancellations, and dispatches instant WhatsApp calendar passes with 14-field CRM logging.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#1A1815] border border-[#2D2824]">
              <h2 className="font-['Instrument_Serif'] text-2xl text-[#F6EFE2] mb-2">3. 435ms P50 Telephony Physics</h2>
              <p className="leading-relaxed">
                Measured across 524,000 synthetic calls (CERN Zenodo DOI 10.5281/zenodo.25707755), direct SIP/WebRTC streaming eliminates the 1,500ms+ wrapper lag common on third-party SaaS voice platforms.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-xs font-mono text-[#B88746]">
            <a href="/delhi" className="hover:underline">Delhi NCR Deployment &rarr;</a>
            <a href="/london" className="hover:underline">London &amp; UK Deployment &rarr;</a>
            <a href="/pricing" className="hover:underline">Published Packages &amp; Carrier Rates &rarr;</a>
            <a href="/call/rhea" className="hover:underline">Dedicated Rhea Advisor Call &rarr;</a>
          </div>
        </div>
      </section>
    </>
  );
}
