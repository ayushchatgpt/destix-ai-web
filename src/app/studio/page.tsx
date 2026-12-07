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
    <Suspense fallback={<div className="min-h-screen bg-[#0C0A09]" />}>
      <StudioContent />
    </Suspense>
  );
}
