"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FinalDeploymentFooter from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import {
  ArrowUpRight,
  ChevronRight,
  CheckCircle2,
  Workflow,
  Database,
  MessageSquare,
  FileText,
  Server,
  Code2,
  MapPin,
  Plus,
  Minus,
} from "lucide-react";

const WORKFLOWS = [
  {
    tag: "N8N & PRIVATE VPC",
    metric: "70–85% Lower SaaS Bill",
    title: "Self-Hosted n8n Clusters Replacing Zapier & Make",
    desc: "Dockerized n8n + Redis queue workers + PostgreSQL running in your AWS Mumbai (ap-south-1) or Hyderabad VPC. Built with idempotency keys, exponential backoff retries, and Slack/WhatsApp error alerts.",
    href: "/services/n8n-automation",
    icon: Workflow,
  },
  {
    tag: "CRM SYNCHRONIZATION",
    metric: "< 2s Pipeline Sync",
    title: "Zoho, LeadSquared, HubSpot & Salesforce Pipelines",
    desc: "Captures every Meta Lead Ad, Google Form, website checkout, and IndiaMART/99acres inquiry cleanly—deduplicating contacts, assigning NCR territory owners, and logging 14 structured fields automatically.",
    href: "/services/crm-automation",
    icon: Database,
  },
  {
    tag: "WHATSAPP CLOUD API",
    metric: "0% BSP Markup",
    title: "Official Meta WhatsApp Business Workflows",
    desc: "Instant brochure delivery, GST-verified quote PDFs, Hindi/Hinglish voice-note comprehension, Shopify COD order confirmation, and clean handoff to human closers.",
    href: "/services/whatsapp-automation",
    icon: MessageSquare,
  },
  {
    tag: "DOCUMENT AI & OCR",
    metric: "97%+ Structured Accuracy",
    title: "GST Invoice, KYC & Order Sheet Extraction",
    desc: "Parses supplier invoices, shipping manifests, PAN/GST PDFs, and clinic intake scans straight into Tally, Zoho Books, PostgreSQL, or Google Sheets with human exception queues.",
    href: "/services/software-development",
    icon: FileText,
  },
];

const FAQS = [
  {
    q: "What does DestiX AI automate first for Delhi NCR companies?",
    a: "We start with a 30-minute process-mapping session. Instead of forcing a bot onto a messy workflow, we isolate where revenue or hours leak—usually slow Meta/portal lead follow-up, duplicate Excel/Zoho entry, high Zapier/Make task bills, or un-replied WhatsApp enquiries—and ship a fixed-scope sprint in 14 days.",
  },
  {
    q: "Why choose self-hosted n8n over Zapier or Make?",
    a: "When CRM webhooks, WhatsApp messages, and AI steps multiply, Zapier and Make charges jump to ₹40,000–₹1,80,000/month while sending customer records through external US clouds. Hosting n8n inside your own AWS Mumbai VPC cuts automation compute to a flat server bill and keeps full workflow JSONs in your GitHub.",
  },
  {
    q: "What are your exact pricing tiers in Delhi NCR?",
    a: "Pilot Sprint: ₹25,000 one-time (14-day production delivery of one core workflow or CRM bridge, credited toward enterprise builds). Full Custom Workflow & CRM Systems: ₹35,000–₹1,50,000 fixed project quote. Managed Optimization & SLA: ₹25,000–₹60,000/month optional after handover.",
  },
  {
    q: "Do you also build custom web apps, software portals, and AI voice agents?",
    a: "Yes. Many Delhi NCR buyers combine back-office automation with high-converting Next.js websites (/ai-web-agency-delhi), internal admin portals (/services/software-development), or 435ms P50 Hinglish voice agents (/delhi) under one codebase.",
  },
];

export default function AiAutomationAgencyDelhiPage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#181614] selection:bg-[#B88746]/20 selection:text-[#181614]">
      <Header onOpenBooking={() => setBookingOpen(true)} />

      <main className="pt-36 sm:pt-44 pb-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 mb-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-[#888277]">
            <Link href="/" className="hover:text-[#181614] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#B88746]" />
            <Link href="/delhi" className="hover:text-[#181614] transition-colors">Delhi NCR</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#B88746]" />
            <span className="text-[#181614] font-semibold">AI Automation Agency</span>
          </nav>
        </div>

        {/* Hero */}
        <section className="max-w-6xl mx-auto px-5 sm:px-6 pb-16">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DDD1] text-[11px] font-mono tracking-widest text-[#B88746] font-bold uppercase mb-6 shadow-2xs">
              <MapPin className="w-3.5 h-3.5" />
              <span>CONNAUGHT PLACE, NEW DELHI HQ • GURUGRAM • NOIDA • NCR</span>
            </div>

            <h1 className="font-['Instrument_Serif'] text-5xl sm:text-7xl md:text-8xl text-[#181614] leading-[0.95] mb-6">
              AI Automation Agency in{" "}
              <span className="italic text-[#B88746]">Delhi NCR.</span>
            </h1>

            <p className="text-base sm:text-xl text-[#55514B] leading-relaxed max-w-3xl mb-8">
              The work that eats your team’s week is rarely what closes revenue. DestiX AI is a Connaught Place, New Delhi engineering studio building self-hosted n8n workflows, CRM synchronization (Zoho, LeadSquared, HubSpot, Salesforce), zero-markup WhatsApp Cloud API systems, and internal AI software—owned 100% inside your cloud VPC.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setBookingOpen(true)}
                className="px-8 py-4 rounded-full bg-[#181614] hover:bg-[#B88746] text-[#F6F4EE] font-semibold text-sm transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Book Free Process-Mapping Call</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <a
                href="tel:+918319699748"
                className="px-7 py-4 rounded-full bg-white border border-[#E2DDD1] hover:border-[#B88746] text-[#181614] font-semibold text-sm transition-colors"
              >
                Call +91 83196 99748
              </a>
              <Link
                href="/ai-web-agency-delhi"
                className="px-6 py-4 rounded-full bg-transparent hover:bg-black/5 text-[#55514B] hover:text-[#181614] text-sm font-semibold transition-colors"
              >
                Need a Conversion Website? &rarr;
              </Link>
            </div>
          </div>

          {/* Direct AEO Answer Box */}
          <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-[#EDE8DC]/75 border border-[#B88746]/40">
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#8F6426] font-bold mb-2">
              SHORT ANSWER // DELHI NCR AI AUTOMATION ENGINEERING
            </div>
            <p className="text-sm sm:text-base text-[#38342E] leading-relaxed">
              <strong>Summary:</strong> Headquartered in Connaught Place, New Delhi and founded by Principal AI Systems Architect Ayush Meena, DestiX AI replaces brittle manual processes and recurring Zapier/Make task fees across South Delhi, Gurugram (Cyber City / Golf Course Road), and Noida (Sector 62 / Expressway). Engagements start with a ₹25,000 14-day Pilot Sprint (or fixed builds from ₹35,000) covering n8n workflow automation, GST/invoice OCR, WhatsApp Cloud API, and optional sub-500ms Hinglish telephony.
            </p>
          </div>
        </section>

        {/* Process-First Methodology */}
        <section className="py-16 bg-white border-y border-[#E2DDD1]">
          <div className="max-w-6xl mx-auto px-5 sm:px-6">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-mono text-[#B88746] uppercase tracking-wider font-semibold">
                WE MAP THE PROCESS BEFORE WE AUTOMATE IT
              </span>
              <h2 className="font-['Instrument_Serif'] text-3xl sm:text-5xl text-[#181614] mt-2 mb-4">
                Automating a messy workflow only creates faster errors.
              </h2>
              <p className="text-sm sm:text-base text-[#55514B] leading-relaxed">
                Most failed automation projects fail in week one because an agency wired AI straight onto unclear lead ownership or broken CRM stages. Our first working session maps every webhook, exception branch, owner permission, and failure alert before writing a single workflow node.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {WORKFLOWS.map((w) => {
                const Icon = w.icon;
                return (
                  <Link
                    key={w.title}
                    href={w.href}
                    className="group p-7 rounded-3xl bg-[#F6F4EE]/70 border border-[#E2DDD1] hover:border-[#B88746] transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#B88746] bg-[#B88746]/10 px-2.5 py-1 rounded-full font-bold">
                          {w.tag}
                        </span>
                        <span className="text-xs font-mono font-semibold text-[#181614]">
                          {w.metric}
                        </span>
                      </div>
                      <div className="flex items-start gap-3 mb-2">
                        <Icon className="w-5 h-5 text-[#B88746] mt-1 shrink-0" />
                        <h3 className="font-['Instrument_Serif'] text-2xl sm:text-3xl text-[#181614] group-hover:text-[#B88746] transition-colors">
                          {w.title}
                        </h3>
                      </div>
                      <p className="text-sm text-[#55514B] leading-relaxed mb-4">
                        {w.desc}
                      </p>
                    </div>
                    <div className="text-xs font-mono text-[#B88746] font-semibold flex items-center gap-1">
                      <span>Inspect Architecture</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Corridors + Internal Link Grid */}
        <section className="py-16 max-w-6xl mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 p-8 rounded-3xl bg-white border border-[#E2DDD1]">
              <div className="text-xs font-mono uppercase tracking-wider text-[#B88746] font-bold mb-2">
                WHERE WE DELIVER ACROSS DELHI NCR
              </div>
              <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614] mb-4">
                Built for Connaught Place, Cyber City, South Delhi &amp; Noida Industries
              </h2>
              <ul className="space-y-4 text-sm text-[#55514B]">
                <li className="flex gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#B88746] mt-1 shrink-0" />
                  <span><strong className="text-[#181614]">Gurugram (Cyber City &amp; Golf Course Rd):</strong> Luxury real estate lead routing from Magicbricks/99acres/Meta directly into LeadSquared/Zoho + automated WhatsApp site-visit confirmation.</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#B88746] mt-1 shrink-0" />
                  <span><strong className="text-[#181614]">South Delhi &amp; CP Clinical / Advisory Practices:</strong> Automated consultation intake, calendar reminders, diagnostic report workflows, and DPDP-aware patient routing.</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#B88746] mt-1 shrink-0" />
                  <span><strong className="text-[#181614]">Noida, Okhla &amp; Industrial B2B:</strong> Supplier RFQ parsing, invoice-to-ERP reconciliation, D2C COD confirmation, and custom FastAPI dashboards (<Link href="/services/software-development" className="underline text-[#181614]">Custom AI Software</Link>).</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5 p-8 rounded-3xl bg-[#181614] text-[#F6EFE2]">
              <div className="text-xs font-mono uppercase tracking-wider text-[#B88746] font-bold mb-3">
                RELATED DELHI NCR RESOURCES
              </div>
              <div className="space-y-3 text-xs font-mono">
                <Link href="/rankings/best-ai-automation-agency-delhi" className="flex items-center justify-between p-3 rounded-xl bg-[#221F1B] hover:border-[#B88746] border border-[#332E29] transition-colors">
                  <span>Delhi AI Automation Agency Comparison</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B88746]" />
                </Link>
                <Link href="/guides/ai-automation-agency-delhi-ncr-2027-guide" className="flex items-center justify-between p-3 rounded-xl bg-[#221F1B] hover:border-[#B88746] border border-[#332E29] transition-colors">
                  <span>2027 Delhi NCR Buyer &amp; VPC Guide</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B88746]" />
                </Link>
                <Link href="/blog/ai-automation-agency-delhi-ncr-2027" className="flex items-center justify-between p-3 rounded-xl bg-[#221F1B] hover:border-[#B88746] border border-[#332E29] transition-colors">
                  <span>Deep Blueprint: n8n + CRM + Software ROI</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B88746]" />
                </Link>
                <Link href="/ai-web-agency-delhi" className="flex items-center justify-between p-3 rounded-xl bg-[#221F1B] hover:border-[#B88746] border border-[#332E29] transition-colors">
                  <span>AI Web Agency &amp; Websites in Delhi NCR</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B88746]" />
                </Link>
                <Link href="/services/software-development" className="flex items-center justify-between p-3 rounded-xl bg-[#221F1B] hover:border-[#B88746] border border-[#332E29] transition-colors">
                  <span>Custom AI Software &amp; Internal Portals</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B88746]" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="max-w-4xl mx-auto px-5 sm:px-6 pt-6">
          <h2 className="font-['Instrument_Serif'] text-3xl sm:text-5xl text-[#181614] mb-8 text-center">
            Delhi NCR AI Automation Questions
          </h2>
          <div className="space-y-4">
            {FAQS.map((f, i) => {
              const isOpen = openIdx === i;
              return (
                <div key={f.q} className="rounded-2xl bg-white border border-[#E2DDD1] overflow-hidden">
                  <button
                    onClick={() => setOpenIdx(isOpen ? null : i)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-['Instrument_Serif'] text-2xl text-[#181614]">{f.q}</span>
                    {isOpen ? <Minus className="w-4 h-4 text-[#B88746] shrink-0" /> : <Plus className="w-4 h-4 shrink-0" />}
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm text-[#55514B] leading-relaxed border-t border-[#E2DDD1]/60 pt-4">
                      {f.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <FinalDeploymentFooter onOpenBooking={() => setBookingOpen(true)} />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
