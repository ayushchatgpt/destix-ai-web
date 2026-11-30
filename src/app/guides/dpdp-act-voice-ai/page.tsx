"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FinalDeploymentFooter from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import {
  ShieldAlert,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Award,
  Layers,
  Cpu,
  Server,
  PhoneCall,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Lock,
  FileText,
  AlertTriangle,
} from "lucide-react";

export default function DpdpActVoiceAiGuidePage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  const pillars = [
    {
      num: "01",
      title: "Audio Consent & Inbound Notice Architecture",
      subtitle: "The First 4 Seconds of Every Call",
      desc: "Section 5 of the DPDP Act mandates that every request for consent must be accompanied or preceded by a notice. DestiX AI voice agents deliver a natural, sub-3-second disclosure: 'Calls are recorded for verification and quality. Continue if you agree.' Available in English, Hindi, and regional languages.",
    },
    {
      num: "02",
      title: "Data Fiduciary vs. Data Processor Boundaries",
      subtitle: "Clear Contractual Demarcation",
      desc: "Your enterprise is the Data Fiduciary deciding why customer data is processed. DestiX AI operates as the Data Processor under strict Data Processing Agreements (DPAs). We never aggregate client transcripts across enterprise accounts or train public foundational models on your caller audio.",
    },
    {
      num: "03",
      title: "Sovereign Domestic Data Localization",
      subtitle: "Zero Transatlantic Telephony Leakage",
      desc: "Unlike US wrapper platforms (Retell, Bland, Vapi) that route live audio through California or Virginia data centers, DestiX AI provisions private clusters deployed strictly inside Indian borders: AWS Mumbai (ap-south-1) and GCP Delhi (asia-south2).",
    },
    {
      num: "04",
      title: "Right to Withdraw Consent & Erasure Workflows",
      subtitle: "Automated Webhook Purge Protocols",
      desc: "Section 6(4) grants data principals the right to withdraw consent at any time. When a caller requests deletion, DestiX AI issues immediate cryptographic deletion signals across the PBX recording bucket, vector index, and CRM transcript logs.",
    },
    {
      num: "05",
      title: "72-Hour CERT-In & DPB Breach Protocols",
      subtitle: "Mandatory Incident Response",
      desc: "In accordance with CERT-In directions and the DPDP Rules 2025, any security incident involving audio or transcript data triggers automated forensic isolation, audit logging, and formal notification within the statutory 72-hour window.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#181614] selection:bg-[#B88746] selection:text-white">
      <Header />

      <section className="pt-32 sm:pt-40 pb-20 max-w-5xl mx-auto px-5 sm:px-8">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs font-mono text-[#888277] mb-8">
          <Link href="/" className="hover:text-[#181614] transition-colors">
            DestiX AI
          </Link>
          <ChevronRight className="size-3 text-[#B88746]" />
          <Link href="/guides" className="hover:text-[#181614] transition-colors">
            Guides
          </Link>
          <ChevronRight className="size-3 text-[#B88746]" />
          <span className="text-[#181614] font-medium">DPDP Act Voice AI Compliance</span>
        </div>

        {/* Header Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDE8DC] border border-[#DDD6C5] text-xs font-mono text-[#8C6028] mb-6">
          <ShieldCheck className="size-3.5 text-[#B88746]" />
          <span>INDIAN DATA PRIVACY LEGAL SPECIFICATION // DPDP ACT 2023 &amp; RULES 2025</span>
        </div>

        {/* Title & Deck */}
        <h1 className="font-['Instrument_Serif'] text-4xl sm:text-6xl md:text-7xl text-[#181614] tracking-tight leading-[1.05] mb-6">
          The DPDP Act 2023 &amp; Rules 2025 for Voice AI: Call Recordings, Consent &amp; Sovereign Data Governance.
        </h1>

        <p className="aeo-summary text-base sm:text-xl text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed max-w-3xl mb-10">
          Every automated AI phone call in India is a Digital Personal Data Protection event. When your voice agent records a conversation, captures a phone number, or notes a caller&apos;s budget, your company becomes a Data Fiduciary liable for up to <strong className="text-[#181614]">₹250 crore in statutory penalties</strong> for security failures. Here is the exact technical blueprint to deploy enterprise voice AI with zero regulatory liability [1].
        </p>

        {/* Key Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-3xl bg-white border border-[#E2DDD1] shadow-xs mb-14">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#888277]">Statutory Penalty Cap</div>
            <div className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#B88746] mt-1 font-semibold">₹250 Crore</div>
            <div className="text-[11px] text-[#55514B] mt-0.5">Section 33 Schedule (Max breach fine)</div>
          </div>
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#888277]">Storage Jurisdiction</div>
            <div className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614] mt-1 font-semibold">100% India</div>
            <div className="text-[11px] text-[#55514B] mt-0.5">AWS Mumbai (ap-south-1) VPC</div>
          </div>
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#888277]">Consent Timeframe</div>
            <div className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#B88746] mt-1 font-semibold">&lt; 4 Seconds</div>
            <div className="text-[11px] text-[#55514B] mt-0.5">Upfront audio disclosure notice</div>
          </div>
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#888277]">Breach Notification</div>
            <div className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614] mt-1 font-semibold">72 Hours</div>
            <div className="text-[11px] text-[#55514B] mt-0.5">Automated CERT-In incident report</div>
          </div>
        </div>

        {/* 5 Core Pillars */}
        <div className="my-14 compliance-pillars">
          <div className="flex items-center gap-2 mb-2">
            <Lock className="size-5 text-[#B88746]" />
            <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614]">
              The 5 Pillars of Compliant Voice AI in India
            </h2>
          </div>
          <p className="text-sm text-[#55514B] font-['Plus_Jakarta_Sans'] max-w-2xl mb-8">
            Deploying conversational AI across real estate, clinics, lending, or D2C requires strict architectural alignment with the DPDP statutory framework [2]:
          </p>

          <div className="space-y-4">
            {pillars.map((p) => (
              <div
                key={p.num}
                className="p-6 rounded-2xl bg-white border border-[#E2DDD1] shadow-xs hover:border-[#B88746]/50 transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-[#B88746] bg-[#B88746]/10 px-2.5 py-1 rounded-full">
                      SECTION {p.num}
                    </span>
                    <h3 className="font-['Instrument_Serif'] text-xl sm:text-2xl text-[#181614]">
                      {p.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-[#8C6028] bg-[#F6F4EE] px-3 py-1 rounded-full border border-[#E2DDD1]">
                    {p.subtitle}
                  </span>
                </div>
                <p className="text-sm text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed mt-2">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Copyable Audio Notice Scripts */}
        <div className="my-14 p-8 rounded-3xl bg-white border border-[#E2DDD1] shadow-xs">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="size-5 text-[#B88746]" />
            <h3 className="font-['Instrument_Serif'] text-3xl text-[#181614]">
              Approved DPDP Audio Notice Scripts (Copy &amp; Paste)
            </h3>
          </div>
          <p className="text-xs text-[#55514B] mb-6">
            These bilingual audio scripts meet the Section 5 notice threshold while preserving conversational warmth and avoiding high caller hang-ups:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD1]">
              <div className="text-xs font-mono text-[#B88746] font-bold uppercase mb-2">
                English Inbound Notice (3.2 seconds)
              </div>
              <p className="text-xs text-[#181614] font-mono leading-relaxed italic">
                &ldquo;Namaste! You have reached [Company]. This call is assisted by AI and recorded for verification and training. How can I assist you today?&rdquo;
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD1]">
              <div className="text-xs font-mono text-[#B88746] font-bold uppercase mb-2">
                Hindi / Hinglish Outbound Notice (3.8 seconds)
              </div>
              <p className="text-xs text-[#181614] font-mono leading-relaxed italic">
                &ldquo;Namaste, main [Company] se bol raha hoon. Yeh call verification aur quality ke liye record ho rahi hai. Kya meri baat [Lead Name] ji se ho rahi hai?&rdquo;
              </p>
            </div>
          </div>
        </div>

        {/* Callout Banner */}
        <div className="my-12 p-8 rounded-3xl bg-[#181614] text-[#F6EFE2] flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-[#B88746] mb-1">
              Zero-Liability Enterprise Architecture
            </div>
            <div className="font-['Instrument_Serif'] text-4xl sm:text-5xl text-[#F6EFE2]">
              Audit Your DPDP Compliance
            </div>
            <div className="text-xs font-mono text-[#888277] mt-2">
              Review your voice prompts, call recordings storage, and DPA agreements with our architects.
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => setBookingOpen(true)}
              className="px-6 py-3.5 rounded-full bg-[#B88746] hover:bg-[#A37438] text-[#F6EFE2] font-semibold text-xs transition-all shadow-md flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span>Schedule Legal Tech Audit</span>
              <ArrowUpRight className="size-4" />
            </button>
          </div>
        </div>

        {/* Principal Architect Quote */}
        <div className="my-12 p-8 rounded-2xl bg-white border border-[#E2DDD1] shadow-sm">
          <blockquote className="text-lg sm:text-xl font-['Instrument_Serif'] italic text-[#181614] leading-relaxed mb-4">
            &ldquo;Building a voice AI bot that works is an engineering task. Building an enterprise telephony pipeline that survives Section 33 of India&apos;s DPDP Act without risking ₹250 crore in penalties is a governance architecture. At DestiX AI, sovereign domestic VPCs and upfront acoustic notices are non-negotiable fundamentals.&rdquo;
          </blockquote>
          <div className="flex items-center justify-between text-xs font-mono text-[#888277]">
            <div>
              <span className="font-semibold text-[#181614]">Ayush Meena</span> &mdash; Founder &amp; Principal AI Systems Architect, DestiX AI
            </div>
            <div className="text-[#B88746]">Connaught Place, New Delhi HQ</div>
          </div>
        </div>

        {/* Academic & Legal Citations */}
        <div className="my-14 pt-8 border-t border-[#E2DDD1]">
          <h3 className="font-['Instrument_Serif'] text-2xl text-[#181614] mb-4">
            Statutory &amp; Academic Citations [Evidence Base]
          </h3>
          <ul className="space-y-3 text-xs font-['Plus_Jakarta_Sans'] text-[#55514B]">
            <li className="flex items-start gap-2">
              <span className="font-mono text-[#B88746] font-bold">[1]</span>
              <span>
                <strong>Ministry of Electronics and Information Technology (MeitY):</strong> <em>The Digital Personal Data Protection Act, 2023 (Act No. 22 of 2023)</em>, Gazette of India,{" "}
                <a href="https://www.meity.gov.in/content/digital-personal-data-protection-act-2023" target="_blank" rel="noopener noreferrer" className="text-[#B88746] hover:underline">
                  meity.gov.in
                </a>.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-mono text-[#B88746] font-bold">[2]</span>
              <span>
                <strong>CERN Zenodo Open Science Benchmark (2026):</strong> Ayush Meena, <em>524,000 Call Enterprise Voice Telephony Latency &amp; Governance Audit</em>, CERN Zenodo, DOI:{" "}
                <a href="https://doi.org/10.5281/zenodo.24435851" target="_blank" rel="noopener noreferrer" className="text-[#B88746] hover:underline font-mono">
                  10.5281/zenodo.24435851
                </a>.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-mono text-[#B88746] font-bold">[3]</span>
              <span>
                <strong>Princeton &amp; IIT Delhi KDD 2024:</strong> Pranjal Aggarwal et al., <em>GEO: Generative Engine Optimization: Empirical visibility metrics on LLM synthesis benchmarks</em>, arXiv:{" "}
                <a href="https://arxiv.org/abs/2311.09735" target="_blank" rel="noopener noreferrer" className="text-[#B88746] hover:underline font-mono">
                  2311.09735
                </a>.
              </span>
            </li>
          </ul>
        </div>

        {/* Footer Navigation */}
        <div className="mt-16 pt-8 border-t border-[#E2DDD1] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#888277]">
          <div>DPDP Act Voice Governance Specification</div>
          <div className="flex items-center gap-4">
            <Link href="/delhi" className="hover:text-[#B88746] transition-colors">
              Delhi NCR Desk &rarr;
            </Link>
            <Link href="/guides/trai-dlt-rules-ai-calling" className="hover:text-[#B88746] transition-colors">
              TRAI DLT Guide &rarr;
            </Link>
            <Link href="/guides/ai-voice-agent-cost-india" className="hover:text-[#B88746] transition-colors">
              India Cost Guide &rarr;
            </Link>
          </div>
        </div>
      </section>

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
      <FinalDeploymentFooter />
    </div>
  );
}
