"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FinalDeploymentFooter from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import VoiceDemoConsole from "@/components/VoiceDemoConsole";
import ProductionPlaybooks from "@/components/ProductionPlaybooks";
import GlobalTelephonyGateways from "@/components/GlobalTelephonyGateways";
import ScopingModel from "@/components/ScopingModel";
import FaqSection from "@/components/FaqSection";
import {
  PhoneCall,
  Mic,
  ArrowRight,
  ArrowUpRight,
  Globe,
  Database,
  Radio,
} from "lucide-react";

const CRM_FIELDS = [
  "01. Caller Full Name",
  "02. Verified Phone / WhatsApp",
  "03. Primary Commercial Intent",
  "04. Qualified Budget / Deal Size",
  "05. Purchase / Booking Timeline",
  "06. Target City / Micro-Market",
  "07. Product / Unit / Service Vertical",
  "08. Qualification Score (0–100)",
  "09. Detected Language / Dialect",
  "10. Call Disposition Status",
  "11. Confirmed Calendar / Viewing Slot",
  "12. Primary Objection / Requirement",
  "13. Caller Sentiment Signal",
  "14. Full Transcript & Recording URL",
];

const TELEPHONY_TRUNKS = [
  {
    region: "India Domestic (+91)",
    carriers: "Tata Tele · Airtel PRI · Exotel",
    compliance: "TRAI TCCCPR 140/160 · DLT · DPDP 2023",
    rate: "₹3.50 – ₹5.50 / min",
  },
  {
    region: "United States (+1)",
    carriers: "Twilio · Telnyx Direct SIP",
    compliance: "FCC STIR/SHAKEN Level A · TCPA Consent",
    rate: "~$0.065 / min",
  },
  {
    region: "United Kingdom (+44 20)",
    carriers: "BT · Gamma Telecom",
    compliance: "Ofcom CLI Rules · UK GDPR Art. 22",
    rate: "£0.045 – £0.065 / min",
  },
  {
    region: "UAE & Europe (+971 / +31 / +49 / +33)",
    carriers: "du / e& Etisalat · Orange · EU Direct SIP",
    compliance: "TDRA · EU GDPR · Frankfurt eu-central-1",
    rate: "€0.035 – €0.049 / min",
  },
];

const LATENCY_STAGES = [
  { stage: "01", title: "Silero VAD + WebRTC AEC", budget: "120ms", note: "Acoustic silence detection & echo cancellation" },
  { stage: "02", title: "Deepgram Nova-3 STT", budget: "110ms", note: "Streaming WebSocket multilingual speech capture" },
  { stage: "03", title: "Groq / Gemini Streaming", budget: "95ms", note: "First-token inference with tool & CRM lookup" },
  { stage: "04", title: "Cartesia / Sarvam TTS", budget: "90ms", note: "Chunked streaming neural voice synthesis" },
  { stage: "05", title: "Tier-1 SIP / WebRTC", budget: "20ms", note: "Direct carrier edge interconnect (zero proxy hops)" },
];

export default function VoiceAgentsPage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#F6F4EE] text-[#181614] selection:bg-[#B88746]/20 selection:text-[#181614]">
      <Header onOpenBooking={() => setBookingOpen(true)} />

      {/* 1. Hero Section */}
      <section className="pt-36 sm:pt-44 pb-16 sm:pb-24 bg-architectural-grid border-b border-[#E2DDD1]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDE8DC] border border-[#E2DDD1] text-[11px] font-['JetBrains_Mono'] tracking-[0.18em] text-[#55514B] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B88746] animate-beacon" />
              SOVEREIGN AI VOICE INFRASTRUCTURE &middot; 435MS P50 (CERN ZENODO DOI)
            </div>

            <h1 className="font-['Instrument_Serif'] text-5xl sm:text-7xl md:text-8xl leading-[0.95] text-[#181614] mb-7">
              AI Voice Agents that answer, qualify, and book revenue{" "}
              <span className="italic text-[#B88746]">24/7.</span>
            </h1>

            <p className="text-base sm:text-xl text-[#55514B] leading-relaxed mb-9 font-normal max-w-3xl">
              Built for both high-volume SMBs and enterprise teams. DestiX AI deploys sub-500ms voice agents over direct WebRTC and Tier-1 SIP/PRI trunks, handles fluent Indian &amp; international dialects, extracts 14 structured CRM fields per call, and leaves 100% of the code and IP inside your cloud.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/studio"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#181614] hover:bg-[#B88746] text-[#F6F4EE] font-semibold text-sm tracking-tight transition-all duration-300 shadow-sm"
              >
                <span>Open Live Voice Studio</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <Link
                href="/call/rhea"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white hover:bg-[#EDE8DC] border border-[#B88746]/60 text-sm font-semibold text-[#181614] transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-[#B88746]" />
                <span>Speak with Rhea Live</span>
              </Link>

              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#FAF6EE] hover:bg-[#EDE8DC] border border-[#E2DDD1] text-xs font-['JetBrains_Mono'] text-[#181614] font-semibold transition-colors cursor-pointer"
              >
                <span>Book 30-Min Call</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#B88746]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sub-500ms Latency & WebRTC/SIP Telephony Breakdown */}
      <section className="py-20 sm:py-24 bg-[#F6F4EE] border-b border-[#E2DDD1]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <div className="max-w-3xl mb-12">
            <div className="text-[11px] font-['JetBrains_Mono'] tracking-[0.2em] text-[#B88746] uppercase font-bold mb-3">
              01 // 435MS P50 PIPELINE &amp; WEBRTC / SIP TELEPHONY
            </div>
            <h2 className="font-['Instrument_Serif'] text-4xl sm:text-6xl text-[#181614] leading-[1.0] mb-4">
              Direct carrier edges.{" "}
              <span className="italic text-[#B88746]">Zero SaaS wrapper lag.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#55514B] leading-relaxed">
              Evaluated across 524,000 synthetic calls under CERN Zenodo DOI{" "}
              <a
                href="https://doi.org/10.5281/zenodo.25707755"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[#181614] hover:text-[#B88746]"
              >
                10.5281/zenodo.25707755
              </a>
              . Every stage streams over low-jitter WebRTC and regional SIP/PRI interconnects.
            </p>
          </div>

          {/* 5-Stage Latency Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
            {LATENCY_STAGES.map((item) => (
              <div
                key={item.stage}
                className="p-5 rounded-2xl bg-white border border-[#E2DDD1] shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-['JetBrains_Mono'] mb-3">
                    <span className="text-[#888277]">STAGE {item.stage}</span>
                    <span className="text-[#B88746] font-bold">{item.budget}</span>
                  </div>
                  <h3 className="font-['Instrument_Serif'] text-xl text-[#181614] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#55514B] leading-relaxed">{item.note}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Regional Carrier Interconnect Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {TELEPHONY_TRUNKS.map((trunk) => (
              <div
                key={trunk.region}
                className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E2DDD1] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-['JetBrains_Mono'] font-bold text-[#181614] mb-2">
                    <Radio className="w-3.5 h-3.5 text-[#B88746]" />
                    <span>{trunk.region}</span>
                  </div>
                  <p className="text-xs text-[#55514B] mb-1">{trunk.carriers}</p>
                  <p className="text-[11px] font-['JetBrains_Mono'] text-[#888277] mb-3">
                    {trunk.compliance}
                  </p>
                </div>
                <div className="pt-2.5 border-t border-[#E2DDD1] text-xs font-['JetBrains_Mono'] font-bold text-[#B88746]">
                  {trunk.rate} pass-through
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Multilingual + 14-Field Structured CRM Extraction */}
      <section className="py-20 sm:py-24 bg-white border-b border-[#E2DDD1]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div>
            <div className="text-[11px] font-['JetBrains_Mono'] tracking-[0.2em] text-[#B88746] uppercase font-bold mb-3">
              02 // MULTILINGUAL CODE-SWITCHING
            </div>
            <h2 className="font-['Instrument_Serif'] text-3xl sm:text-5xl text-[#181614] leading-[1.04] mb-5">
              Indian &amp; international voice fluency{" "}
              <span className="italic text-[#B88746]">mid-sentence.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#55514B] leading-relaxed mb-6">
              Real callers do not speak textbook scripts. Our streaming pipeline handles automatic language detection and colloquial code-switching within the first 2 seconds of speech—preserving SKUs, pincodes, postcodes, and proper nouns cleanly.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD1]">
                <div className="font-['JetBrains_Mono'] font-bold text-[#181614] mb-1.5 flex items-center gap-1.5">
                  <Mic className="w-3.5 h-3.5 text-[#B88746]" />
                  <span>Indian Languages</span>
                </div>
                <p className="text-[#55514B] leading-relaxed">
                  English, Hindi, Urban Hinglish, Marathi, Gujarati, Kannada, Telugu, Tamil, Bengali &amp; Punjabi.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD1]">
                <div className="font-['JetBrains_Mono'] font-bold text-[#181614] mb-1.5 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-[#B88746]" />
                  <span>International Markets</span>
                </div>
                <p className="text-[#55514B] leading-relaxed">
                  UK English, US English &amp; Spanish (EN/ES), Gulf Arabic, French, Dutch &amp; German.
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-[#F6F4EE] border border-[#E2DDD1]">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="text-[11px] font-['JetBrains_Mono'] tracking-[0.18em] text-[#B88746] uppercase font-bold flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5" />
                <span>03 // 14-FIELD CRM EXTRACTION</span>
              </div>
              <span className="text-[10px] font-['JetBrains_Mono'] px-2.5 py-0.5 rounded-full bg-white border border-[#E2DDD1] text-[#55514B]">
                &lt; 2s Webhook Sync
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#55514B] mb-5">
              Every call automatically outputs a 14-field JSON payload into HubSpot, Salesforce, Zoho, LeadSquared, Follow Up Boss, Shopify, or custom ERPs alongside instant WhatsApp confirmation:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-['JetBrains_Mono']">
              {CRM_FIELDS.map((field) => (
                <div
                  key={field}
                  className="px-3 py-2 rounded-xl bg-white border border-[#E2DDD1] text-[#181614]"
                >
                  {field}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Voice Studio Console + Playbooks + Gateways + Scoping + FAQ */}
      <div id="demo-console">
        <VoiceDemoConsole onOpenBooking={() => setBookingOpen(true)} />
      </div>
      <ProductionPlaybooks />
      <GlobalTelephonyGateways />
      <ScopingModel onOpenBooking={() => setBookingOpen(true)} />
      <FaqSection />

      <FinalDeploymentFooter onOpenBooking={() => setBookingOpen(true)} />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </main>
  );
}
