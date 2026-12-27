"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FinalDeploymentFooter from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import {
  Cpu,
  Layers,
  Zap,
  CheckCircle2,
  ChevronRight,
  ArrowUpRight,
  ShieldCheck,
  GitBranch,
  RefreshCw,
  Sparkles,
} from "lucide-react";

export default function AutonomousAgentsPage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  const capabilities = [
    {
      title: "LangGraph State Machines",
      desc: "Deterministic cyclic graphs that plan, execute, evaluate, and self-correct across multi-step enterprise workflows with comprehensive state persistence.",
      tag: "CYCLIC GRAPHS",
    },
    {
      title: "Multi-Agent Specialist Swarms",
      desc: "Specialized agent collectives: researcher agents, validation agents, compliance auditors, and execution agents collaborating through structured messaging.",
      tag: "AGENTIC SWARMS",
    },
    {
      title: "Autonomous Tool & API Execution",
      desc: "Agents equipped with strictly sandboxed browser automation, SQL querying, REST API execution, and CRM manipulation tools with human approval gates.",
      tag: "SECURE SANDBOX",
    },
    {
      title: "Self-Correction & Reflection Loops",
      desc: "Agents review their own outputs against predefined schemas and quality metrics before presenting final deliverables to human executives.",
      tag: "AUTO-VERIFICATION",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#181614] selection:bg-[#B88746]/20 selection:text-[#181614]">
      <Header onOpenBooking={() => setBookingOpen(true)} />

      <main className="pt-36 sm:pt-44 pb-24 max-w-6xl mx-auto px-5 sm:px-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-[#888277] mb-8">
          <Link href="/" className="hover:text-[#181614] transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#B88746]" />
          <Link href="/solutions" className="hover:text-[#181614] transition-colors">Solutions</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#B88746]" />
          <span className="text-[#181614] font-semibold">Autonomous Agents</span>
        </nav>

        <header className="mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DDD1] text-[11px] font-mono tracking-widest text-[#B88746] font-bold uppercase mb-6 shadow-2xs">
            <Cpu className="size-3.5 text-[#B88746]" />
            <span>AGENTIC SYSTEMS PRACTICE // DESTIX AI</span>
          </div>
          <h1 className="font-['Instrument_Serif'] text-5xl sm:text-7xl md:text-8xl text-[#181614] leading-[0.95] mb-6">
            Autonomous AI Agents &amp;{" "}
            <span className="italic text-[#B88746]">Agentic Swarms.</span>
          </h1>
          <p className="text-base sm:text-lg text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed max-w-3xl mb-8">
            Engineered by Principal AI Systems Architect Ayush Meena. We architect autonomous agentic systems that move beyond static prompts into dynamic, self-correcting task execution across APIs, databases, and enterprise software.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button
              onClick={() => setBookingOpen(true)}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#181614] hover:bg-[#B88746] text-[#F6F4EE] font-semibold text-sm transition-all duration-300 shadow-md flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>Schedule Agent Architecture Briefing</span>
              <ArrowUpRight className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
            <Link
              href="/pricing"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white border border-[#E2DDD1] hover:border-[#181614] text-[#181614] font-semibold text-sm transition-all duration-300 text-center"
            >
              Review Commercial Models
            </Link>
          </div>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {capabilities.map((cap, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-white border border-[#E2DDD1] shadow-xs hover:border-[#B88746]/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-mono tracking-wider uppercase text-[#B88746] bg-[#B88746]/10 px-2.5 py-1 rounded-full font-semibold block w-fit mb-4">
                  {cap.tag}
                </span>
                <h3 className="font-['Instrument_Serif'] text-2xl sm:text-3xl text-[#181614] mb-3">
                  {cap.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed mb-6">
                  {cap.desc}
                </p>
              </div>
              <div className="pt-4 border-t border-[#E2DDD1]/60 flex items-center gap-2 text-xs font-semibold text-[#181614]">
                <CheckCircle2 className="size-4 text-[#B88746]" />
                <span>Deterministic Enterprise State Machine</span>
              </div>
            </div>
          ))}
        </section>

        {/* Production Multi-Agent Workflows & Security Model */}
        <section className="mb-20 p-8 sm:p-12 rounded-3xl bg-white border border-[#E2DDD1] shadow-xs">
          <div className="max-w-3xl mb-10">
            <span className="text-[11px] font-mono tracking-widest uppercase text-[#B88746] font-semibold block mb-2">
              2027 Production Agent Blueprints
            </span>
            <h2 className="font-['Instrument_Serif'] text-3xl sm:text-5xl text-[#181614] mb-4">
              Three Deterministic Agent Swarms Deployed Inside Your VPC
            </h2>
            <p className="text-sm sm:text-base text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed">
              Unbounded chat agents hallucinate and break production workflows. DestiX AI wraps every autonomous agent in typed JSON tool schemas, strict retry limits, budget caps, and human-in-the-loop approval checkpoints inside your private AWS, GCP, or EU VPC.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="p-6 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD1]">
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#B88746] font-bold mb-2">WORKFLOW 01</div>
              <h3 className="font-['Instrument_Serif'] text-2xl text-[#181614] mb-2">Inbound Lead Research &amp; Enrich Swarm</h3>
              <p className="text-xs sm:text-sm text-[#55514B] leading-relaxed">
                Triggered in &lt;2 seconds when a form or call arrives. Enriches company LinkedIn, domain stack, funding stage, and decision-maker role, scores ICP fit, writes 14 structured fields to HubSpot/Salesforce, and drafts a custom scoping brief before your AE or voice agent dials out.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD1]">
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#B88746] font-bold mb-2">WORKFLOW 02</div>
              <h3 className="font-['Instrument_Serif'] text-2xl text-[#181614] mb-2">CRM Triage &amp; Pipeline Recovery Agent</h3>
              <p className="text-xs sm:text-sm text-[#55514B] leading-relaxed">
                Continuously audits stalled deals across Zoho CRM, LeadSquared, and HubSpot, parses call transcripts + WhatsApp threads, detects missed follow-ups, drafts compliant reactivation messages, and schedules automated callbacks with full human approval gates.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD1]">
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#B88746] font-bold mb-2">WORKFLOW 03</div>
              <h3 className="font-['Instrument_Serif'] text-2xl text-[#181614] mb-2">Document &amp; Compliance Auditor</h3>
              <p className="text-xs sm:text-sm text-[#55514B] leading-relaxed">
                Ingests vendor PDFs, KYC packets, invoices, and call logs, validates against regulatory checklists (TRAI DLT, DPDP, GDPR, HIPAA-ready rules), flags anomalies with exact page/timestamp citations, and pushes structured audit records to Postgres or ERP.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-[#E2DDD1]">
            <div>
              <h3 className="font-['Instrument_Serif'] text-2xl text-[#181614] mb-3">
                Private VPC Security &amp; Commercial Ownership
              </h3>
              <p className="text-xs sm:text-sm text-[#55514B] leading-relaxed mb-4">
                Every LangGraph state machine, tool adapter, and n8n bridge runs inside Docker/Kubernetes containers on your own cloud account. You retain 100% source code ownership, zero per-seat SaaS lock-in, and complete audit logging of every LLM call and tool execution.
              </p>
              <ul className="space-y-2 text-xs text-[#181614] font-medium">
                <li>• Pilot Sprint: ₹25,000 / $1,500 (14-day single-agent deployment)</li>
                <li>• Growth Workflow Retainer: ₹25,000 – ₹60,000/mo</li>
                <li>• Full Enterprise VPC Swarm: ₹2,50,000+ / $5,000+ one-time</li>
              </ul>
            </div>
            <div>
              <h3 className="font-['Instrument_Serif'] text-2xl text-[#181614] mb-3">
                Autonomous Agent Engineering FAQ
              </h3>
              <div className="space-y-3 text-xs sm:text-sm text-[#55514B]">
                <div>
                  <strong className="text-[#181614]">How do you prevent agents from hallucinating API calls?</strong>
                  <p>Every tool call is validated via strict Zod/Pydantic schemas, sandboxed permissions, and deterministic state transitions with human confirmation for destructive writes.</p>
                </div>
                <div>
                  <strong className="text-[#181614]">Can agents trigger phone calls and WhatsApp messages?</strong>
                  <p>Yes. Agents natively connect to our 435ms P50 SIP/WebRTC voice stack and zero-markup Meta WhatsApp Cloud API workflows.</p>
                </div>
                <div>
                  <strong className="text-[#181614]">Do we own the codebase after deployment?</strong>
                  <p>Yes. All workflows, prompts, and TypeScript/Python agent repositories are delivered directly into your GitHub/GitLab and cloud VPC.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="p-8 sm:p-12 rounded-3xl bg-[#181614] text-[#F6F4EE] border border-[#33302B] text-center">
          <h2 className="font-['Instrument_Serif'] text-3xl sm:text-5xl text-white mb-4">
            Build Your Autonomous Workforce.
          </h2>
          <p className="text-sm sm:text-base text-[#BDBAA8] max-w-xl mx-auto mb-8 font-['Plus_Jakarta_Sans']">
            Deploy production-ready LangGraph multi-agent swarms engineered for revenue-critical enterprise execution.
          </p>
          <button
            onClick={() => setBookingOpen(true)}
            className="px-8 py-4 rounded-full bg-[#B88746] hover:bg-[#D4A359] text-[#181614] font-semibold text-sm transition-all duration-300 shadow-lg cursor-pointer"
          >
            Deploy Autonomous Agents
          </button>
        </div>
      </main>

      <FinalDeploymentFooter onOpenBooking={() => setBookingOpen(true)} />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}