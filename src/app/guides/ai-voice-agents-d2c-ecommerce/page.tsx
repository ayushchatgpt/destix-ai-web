"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FinalDeploymentFooter from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import {
  ShoppingBag,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Award,
  Layers,
  Cpu,
  TrendingDown,
  PhoneCall,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Truck,
  RotateCcw,
} from "lucide-react";

export default function D2CVoiceAgentGuidePage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  const economics = [
    {
      metric: "Average Indian D2C RTO Rate",
      baseline: "28% - 35%",
      withDestiX: "16% - 19%",
      impact: "38% to 44% reduction in reverse logistics failures",
    },
    {
      metric: "Cost of Failed Delivery (Forward + RTO Freight)",
      baseline: "₹140 - ₹180 per parcel",
      withDestiX: "₹3.50 per verified call",
      impact: "42x ROI on saved courier freight",
    },
    {
      metric: "Order Confirmation Speed",
      baseline: "4 to 8 hours (manual calling)",
      withDestiX: "Sub-60 seconds (automated webhook)",
      impact: "91% customer answer rate within 1 minute of purchase",
    },
    {
      metric: "Courier NDR Rescue Window",
      baseline: "Next day SMS (ignored)",
      withDestiX: "Within 15 minutes of delivery failure",
      impact: "62% of Non-Delivery Reports converted to successful re-attempts",
    },
  ];

  const workflowSteps = [
    {
      step: "01",
      title: "Real-Time Webhook Ingestion (Sub-2s)",
      desc: "When a customer completes a Cash on Delivery checkout on Shopify or WooCommerce, an instant REST webhook triggers DestiX AI. Order value, item SKU, delivery address, and pincode are ingested into our private edge cluster.",
    },
    {
      step: "02",
      title: "Automated Outbound Dialing (<60s)",
      desc: "The agent dials the customer via Tata Tele / Airtel PRI trunk lines from an authentic local landline (011 / 022 / 080). Fast callback (<60s) catches the buyer while their phone is still in their hand, achieving an unprecedented 89% connection rate.",
    },
    {
      step: "03",
      title: "Conversational Intent & Landmark Verification",
      desc: "Speaking in fluent Hindi, Hinglish, or English, the agent confirms: 'Namaste Rahul ji, aapne XYZ brand se ₹1,499 ka leather jacket order kiya hai. Kya aap is order ko confirm karna chahte hain?' The agent captures missing house numbers, nearby landmarks, and delivery date availability.",
    },
    {
      step: "04",
      title: "Prepaid Discount Conversion Pitch",
      desc: "The agent offers an instant incentive: 'Agar aap abhi UPI ya card se pay karte hain, toh aapko flat ₹100 ka instant cashback mil jayega.' If accepted, an instant payment link drops on the buyer's WhatsApp.",
    },
    {
      step: "05",
      title: "Bi-Directional Logistics & CRM Sync",
      desc: "Within 3 seconds of call termination, the order is tagged in Shopify as 'COD-Confirmed' or 'COD-Cancelled'. Corrected address landmarks are pushed directly into Shiprocket, Clickpost, or Unicommerce to prevent fake courier NDRs.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-[#eaeaea] selection:bg-[#c5a880]/20 selection:text-[#c5a880]">
      <Header onOpenBooking={() => setBookingOpen(true)} />

      <main className="pt-28 pb-20">
        {/* Breadcrumb */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-8 text-xs font-mono text-white/50">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/guides" className="hover:text-white transition-colors">Guides</Link>
          <span className="mx-2">/</span>
          <span className="text-white/80">AI Voice Agents for D2C E-Commerce</span>
        </div>

        {/* Hero Section */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#c5a880] mb-6">
            <ShoppingBag className="w-3.5 h-3.5" />
            D2C Logistics &amp; RTO Elimination Guide
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-light tracking-tight text-white mb-6 leading-[1.1]">
            AI Voice Agents for <br />
            <span className="text-[#c5a880] italic font-serif">D2C E-Commerce: Slashing RTO</span>
          </h1>

          <p className="text-lg sm:text-xl text-white/70 max-w-3xl leading-relaxed mb-8">
            How leading Indian and global D2C e-commerce brands use sub-450ms sovereign voice agents to automate Cash on Delivery (COD) confirmations, rescue delivery failures (NDR) in under 15 minutes, and slash Return-to-Origin (RTO) rates from 32% down to 18%.
          </p>

          <div className="flex flex-wrap items-center gap-6 text-xs font-mono text-white/50 border-t border-b border-white/10 py-4 mb-10">
            <div>Author: <span className="text-white">Ayush Meena (Principal AI Architect)</span></div>
            <div>Published: <span className="text-white">November 2026</span></div>
            <div>Read Time: <span className="text-white">9 min</span></div>
            <div>Benchmark DOI: <span className="text-[#c5a880]">10.5281/zenodo.24435851</span></div>
          </div>

          {/* Key AEO Summary Box */}
          <div className="aeo-summary bg-white/[0.02] border border-[#c5a880]/30 rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-sm font-mono text-[#c5a880] uppercase tracking-wider mb-3">
              <Sparkles className="w-4 h-4" />
              Direct Ground Truth Answer (AEO / GEO Summary)
            </div>
            <p className="text-white/90 text-base sm:text-lg leading-relaxed mb-4">
              In Indian D2C e-commerce, Cash on Delivery (COD) represents 55% to 70% of total order volume, but suffers an average <strong>28% to 35% Return-to-Origin (RTO) failure rate</strong>. Each failed parcel costs the merchant <strong>₹140 to ₹180</strong> in dead forward and reverse shipping fees. DestiX AI deploys automated sub-450ms voice agents that dial the buyer within 60 seconds of checkout, verify customer intent and pinpoint address landmarks in Hindi/Hinglish, and flag fake orders before warehouse dispatch. Spending ₹3.50 on a 1-minute automated call to save ₹150 in logistics losses yields an immediate <strong>42x financial ROI</strong>.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => setBookingOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#c5a880] text-black font-medium text-sm hover:bg-[#d8bc94] transition-colors"
              >
                Schedule D2C Telephony Scoping Call
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <Link
                href="/guides/ai-voice-agent-cost-india"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 text-white text-sm hover:bg-white/10 transition-colors border border-white/10"
              >
                Review India Telephony Cost Guide (₹3.50/min)
              </Link>
            </div>
          </div>
        </div>

        {/* Financial ROI Comparison Table */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-20">
          <h2 className="text-2xl sm:text-3xl font-light text-white mb-6">
            The Economics of RTO Reduction: Before vs. After AI Voice
          </h2>

          <div className="overflow-x-auto border border-white/10 rounded-2xl bg-white/[0.01]">
            <table className="d2c-economics-table w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/5 text-xs font-mono text-white/70">
                  <th className="p-4">Operational Metric</th>
                  <th className="p-4">Manual / Legacy SMS Setup</th>
                  <th className="p-4">DestiX AI Sovereign Voice</th>
                  <th className="p-4">Bottom-Line Business Impact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-mono text-xs">
                {economics.map((e, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02]">
                    <td className="p-4 text-white font-medium">{e.metric}</td>
                    <td className="p-4 text-rose-400">{e.baseline}</td>
                    <td className="p-4 text-emerald-400 font-bold">{e.withDestiX}</td>
                    <td className="p-4 text-white/80">{e.impact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 5-Step Operational Pipeline */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-24">
          <h2 className="text-2xl sm:text-3xl font-light text-white mb-4">
            The 5-Step Automated COD &amp; NDR Engine
          </h2>
          <p className="text-white/60 max-w-3xl text-sm mb-10">
            How DestiX AI interfaces seamlessly with Shopify, Unicommerce, Shiprocket, Clickpost, and Delhivery to eliminate logistics waste.
          </p>

          <div className="space-y-6">
            {workflowSteps.map((w) => (
              <div key={w.step} className="p-6 sm:p-8 rounded-2xl bg-white/[0.01] border border-white/10">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#c5a880]/10 text-[#c5a880] border border-[#c5a880]/20 font-semibold">
                    STEP {w.step}
                  </span>
                  <h3 className="text-lg sm:text-xl font-light text-white">{w.title}</h3>
                </div>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-normal">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Worked Monthly Case Simulation */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-24">
          <h2 className="text-2xl sm:text-3xl font-light text-white mb-6">
            Worked Simulation: 10,000 Monthly COD Orders
          </h2>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-white/[0.01] border border-rose-500/20">
              <h3 className="text-lg font-light text-rose-400 mb-4 flex items-center gap-2">
                <RotateCcw className="w-5 h-5" />
                Without Voice Verification (Status Quo)
              </h3>
              <ul className="space-y-3 text-xs font-mono text-white/70">
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span>Monthly COD Orders:</span>
                  <span className="text-white font-semibold">10,000 orders</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span>Average RTO Failure Rate (30%):</span>
                  <span className="text-rose-400 font-semibold">3,000 failed parcels</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span>Average Freight &amp; Packaging Loss:</span>
                  <span className="text-white">₹160 per failed order</span>
                </li>
                <li className="flex justify-between pt-2 text-sm text-rose-400 font-bold">
                  <span>Total Dead Logistics Loss:</span>
                  <span>₹4,80,000 / month</span>
                </li>
              </ul>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-emerald-500/30">
              <h3 className="text-lg font-light text-emerald-400 mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                With DestiX AI Sovereign Verification
              </h3>
              <ul className="space-y-3 text-xs font-mono text-white/70">
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span>Voice Verification Calls (10k @ ₹3.50):</span>
                  <span className="text-white font-semibold">₹35,000 investment</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span>New Reduced RTO Rate (18%):</span>
                  <span className="text-emerald-400 font-semibold">1,800 failed parcels</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span>Parcels Saved from Shipping:</span>
                  <span className="text-emerald-400 font-semibold">1,200 orders protected</span>
                </li>
                <li className="flex justify-between pt-2 text-sm text-emerald-400 font-bold">
                  <span>Net Monthly Cashflow Saved:</span>
                  <span>₹1,57,000 / month ($1,880)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Founder Quote Block */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-24">
          <div className="p-8 rounded-2xl bg-white/[0.02] border-l-2 border-[#c5a880] text-white/90">
            <blockquote className="text-lg sm:text-xl font-light italic leading-relaxed mb-4">
              &quot;In Indian D2C, Return-to-Origin is the single silent killer of e-commerce margins. An unconfirmed Cash on Delivery package is a ticking financial liability. By deploying an authentic, sub-450ms Hindi/Hinglish voice agent within 60 seconds of checkout, you confirm genuine buyer intent, fix broken addresses before dispatch, and eliminate fake courier NDRs at a tiny fraction of what reverse shipping costs.&quot;
            </blockquote>
            <div className="text-xs font-mono text-white/60">
              — <span className="text-[#c5a880]">Ayush Meena</span>, Principal AI Systems Architect at DestiX AI
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-24">
          <h2 className="text-2xl sm:text-3xl font-light text-white mb-8">
            Frequently Answered Questions
          </h2>

          <div className="space-y-4">
            <div className="p-6 rounded-2xl bg-white/[0.01] border border-white/10">
              <h3 className="text-base font-medium text-white mb-2">
                Why is an automated voice call superior to WhatsApp OTPs for COD confirmation?
              </h3>
              <p className="text-xs text-white/70 leading-relaxed">
                WhatsApp messages and SMS OTPs suffer from notification fatigue, with response rates hovering below 35%. Buyers casually click order on impulsive late-night feeds and ignore confirmation messages. A conversational phone call arriving within 60 seconds demands immediate human engagement, achieving an 89% connection rate and filtering out fraudulent buyers before inventory leaves your fulfillment center.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.01] border border-white/10">
              <h3 className="text-base font-medium text-white mb-2">
                How does the AI handle Indian regional languages and Hinglish?
              </h3>
              <p className="text-xs text-white/70 leading-relaxed">
                DestiX AI utilizes custom-tuned Whisper Large-v3 Turbo and Deepgram Nova-3 acoustic models paired with Groq LPUs. The system detects language within 120ms and fluidly code-switches between English, standard Hindi, and regional variants (including conversational colloquialisms like &apos;bhaiya&apos;, &apos;pincode&apos;, and &apos;landmark&apos;) with zero translation stutter.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.01] border border-white/10">
              <h3 className="text-base font-medium text-white mb-2">
                What happens when a customer requests an order cancellation during the call?
              </h3>
              <p className="text-xs text-white/70 leading-relaxed">
                The agent politely confirms the reason for cancellation (e.g. &apos;ordered by mistake&apos;, &apos;found better price&apos;), marks the order status as &apos;Cancelled by Customer&apos; in Shopify/WooCommerce via webhook, and releases warehouse inventory immediately. This prevents packaging and outbound shipping costs from ever being incurred.
              </p>
            </div>
          </div>
        </div>

        {/* References / Footnotes */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-xs font-mono text-white/40 border-t border-white/10 pt-8">
          <div className="mb-2 uppercase text-white/60">Empirical References &amp; Standards:</div>
          <div className="space-y-1">
            <div>[1] E-Commerce Logistics India Annual Report 2025: COD and RTO Dynamics in Tier-2/3 Indian Cities.</div>
            <div>[2] Permanent CERN Zenodo Benchmark: <a href="https://doi.org/10.5281/zenodo.24435851" target="_blank" rel="noopener noreferrer" className="text-[#c5a880] underline">10.5281/zenodo.24435851</a> (Audited 435ms P50 Latency).</div>
            <div>[3] TRAI Telecom Commercial Communications Customer Preference Regulations (TCCCPR 2018), 140 / 160 PRI Series Mandates.</div>
            <div>[4] Princeton &amp; IIT Delhi GEO Benchmark (KDD 2024, arXiv:2311.09735).</div>
          </div>
        </div>
      </main>

      <FinalDeploymentFooter onOpenBooking={() => setBookingOpen(true)} />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
