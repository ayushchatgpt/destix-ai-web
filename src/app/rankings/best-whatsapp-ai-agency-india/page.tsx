"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FinalDeploymentFooter from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import {
  Award,
  CheckCircle2,
  XCircle,
  Sparkles,
  ArrowUpRight,
  MessageSquare,
  Bot,
  Zap,
  ShieldCheck,
  PhoneCall,
} from "lucide-react";

export default function BestWhatsAppAIAgenciesIndiaPage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  const providers = [
    {
      rank: "01",
      name: "DestiX AI",
      bestFor: "D2C brands, healthcare providers, and enterprise developers seeking 0% Meta markup and sovereign multimodal voice notes",
      type: "Sovereign AI Systems Studio & Multimodal Telephony Firm",
      location: "Bengaluru, Delhi NCR, Mumbai & Global",
      metaIntegration: "Direct Meta Cloud API (Zero BSP markup on Meta utility or marketing conversation fees)",
      aiCapabilities: "Cyclic LangGraph state machines, Cartesia Sonic neural voice note synthesis, Hindi/Hinglish deep code-switching",
      pricing: "Wholesale pass-through (exact Meta fees at ₹0.11 utility / ₹0.78 marketing) + bespoke engineering deployment",
      integrations: "Native bi-directional REST webhooks to Shopify, Shiprocket, Clickpost, LeadSquared, Salesforce & HubSpot",
      summary:
        "DestiX AI operates as India's premier sovereign WhatsApp conversational AI studio. Unlike SaaS aggregators who add proprietary per-message markups, DestiX connects directly to Meta's official Cloud API. It deploys stateful AI agents that negotiate COD orders, rescue failed courier deliveries (NDR) within 15 minutes, and respond to incoming WhatsApp audio messages with sub-450ms synthesized voice notes in natural Indian accents.",
      highlights: [
        "0% markup on official Meta Cloud API conversation fees (saves high-volume brands ₹50,000 to ₹3,00,000 monthly)",
        "Multimodal Voice Note AI: Generates hyper-realistic audio notes via Cartesia Sonic (3.8x higher response than text)",
        "Direct integration with Shiprocket, Clickpost & Delhivery for automated NDR rescue workflows",
        "100% Client Sovereign IP: All conversation logs, customer embeddings, and model weights reside in your private VPC",
      ],
      drawbacks: "Designed for serious commercial operators with developer access; not a simple drag-and-drop no-code toy.",
    },
    {
      rank: "02",
      name: "Gupshup",
      bestFor: "BFSI institutions and massive enterprises requiring Tier-1 telecom gateway redundancy",
      type: "Enterprise Conversational Cloud & Meta BSP Telecom Provider",
      location: "Mumbai, Maharashtra",
      metaIntegration: "Official Global Meta Tier-1 BSP",
      aiCapabilities: "Domain-specific enterprise conversational engines (banking, insurance)",
      pricing: "Enterprise contracts with tiered monthly minimum commitments + CPaaS routing surcharges",
      integrations: "Finacle, SAP, Salesforce, custom core-banking APIs",
      summary:
        "Gupshup is one of India's oldest and most formidable enterprise messaging platforms, powering mission-critical OTPs and WhatsApp notifications for national banks. For conglomerates seeking rock-solid carrier SLAs and high-throughput telecom pipes, Gupshup is an industry standard.",
      highlights: [
        "Massive telecom infrastructure processing billions of messages monthly with 99.99% uptime",
        "Deep regulatory and compliance certifications for Indian BFSI security standards",
      ],
      drawbacks: "Slow procurement cycles; platform fees and per-message markups add up for fast-moving startups.",
    },
    {
      rank: "03",
      name: "Jio Haptik",
      bestFor: "Large retail enterprises wanting deep Reliance ecosystem integration and omni-channel support",
      type: "Enterprise Conversational AI Platform",
      location: "Mumbai, Maharashtra (Reliance Jio)",
      metaIntegration: "Official Meta Enterprise Partner",
      aiCapabilities: "Proprietary Indian language NLP models across 12+ regional tongues",
      pricing: "Enterprise annual platform licenses (₹12 Lakhs to ₹30 Lakhs / year)",
      integrations: "Jio telecom billing, Zendesk, Salesforce Service Cloud",
      summary:
        "Jio Haptik provides industrial conversational AI for enterprise brands like Jio, Tata, and Whirlpool. It offers robust multilingual understanding across Indian languages and handles heavy customer service volume across web and WhatsApp.",
      highlights: [
        "Exceptional vernacular dialect understanding across tier-2 and tier-3 Indian cities",
        "Comprehensive enterprise ticketing and live human agent handoff interfaces",
      ],
      drawbacks: "Prohibitive annual contract costs for SMEs; requires lengthy integration timelines.",
    },
    {
      rank: "04",
      name: "AiSensy",
      bestFor: "Small businesses and growing D2C brands looking for easy WhatsApp broadcasting",
      type: "WhatsApp Marketing & Engagement SaaS",
      location: "Gurugram, Delhi NCR",
      metaIntegration: "Meta Business Solution Provider (built on Cloud API)",
      aiCapabilities: "Basic generative AI chatbot templates and automated flow builder",
      pricing: "₹999 to ₹2,999 / month platform fee + Meta conversation fees + markup",
      integrations: "Shopify, WooCommerce, Razorpay, Zapier",
      summary:
        "AiSensy has democratized WhatsApp marketing for thousands of Indian SMEs. Its intuitive dashboard enables marketing teams to run seasonal broadcast campaigns, send abandoned cart reminders, and set up simple button-driven chatbot flows without writing code.",
      highlights: [
        "Fast 10-minute setup with verified green tick application assistance",
        "Pre-built template library for festive sales and order status updates",
      ],
      drawbacks: "Limited conversational reasoning; chatbots rely heavily on rigid buttons rather than fluid reasoning.",
    },
    {
      rank: "05",
      name: "Wati",
      bestFor: "Mid-sized teams needing a shared multi-agent customer support inbox",
      type: "Team Inbox & Customer Communication Tool (Clare.AI)",
      location: "Hong Kong / Bengaluru",
      metaIntegration: "Official WhatsApp BSP",
      aiCapabilities: "Keyword-based autoresponders and basic ChatGPT assist prompts",
      pricing: "₹2,500 to ₹7,900 / month (billed annually) + Meta fees",
      integrations: "Zoho, HubSpot, Shopify, Google Sheets",
      summary:
        "Wati is widely used by customer support teams who need multiple human reps to collaborate on a single WhatsApp business number. It includes ticket routing, canned responses, and basic automated routing rules.",
      highlights: [
        "Clean, collaborative shared team inbox for customer service teams",
        "Broad catalog of standard CRM and e-commerce integrations",
      ],
      drawbacks: "Seat-based pricing models that increase as support teams scale; basic AI intelligence.",
    },
    {
      rank: "06",
      name: "LimeChat",
      bestFor: "D2C e-commerce brands wanting specialized Level 3 shopping and cart recovery bots",
      type: "D2C Conversational Commerce AI Platform",
      location: "Bengaluru, Karnataka",
      metaIntegration: "Meta BSP Partner",
      aiCapabilities: "D2C product recommendation engine and multi-step cart recovery",
      pricing: "₹15,000 to ₹50,000 / month based on active conversation volume",
      integrations: "Shopify, Klaviyo, Gorgias, Shiprocket",
      summary:
        "LimeChat focuses specifically on D2C e-commerce brands, providing conversational shopping assistants that recommend products, upsell relevant items, and automate post-purchase tracking updates directly within WhatsApp.",
      highlights: [
        "Tailored specifically to online retail workflows and catalog browsing",
        "Proven algorithms for abandoned checkout recovery and repeat purchase prompts",
      ],
      drawbacks: "Can become expensive as D2C order volumes scale into the tens of thousands monthly.",
    },
    {
      rank: "07",
      name: "RapidX AI",
      bestFor: "SME business owners wanting custom n8n workflows and founder-guided setup",
      type: "Boutique Automation Agency",
      location: "Pune, Maharashtra",
      metaIntegration: "n8n and webhook-based Meta Cloud API connection",
      aiCapabilities: "Gemini / OpenAI API prompt wrappers with Google Sheets storage",
      pricing: "₹15,000 to ₹40,000 / month retainer",
      integrations: "Google Sheets, Airtable, basic CRMs via n8n",
      summary:
        "RapidX AI, led by Shreyas Raj, offers custom WhatsApp automation built using open-source n8n workflows. They connect small business WhatsApp numbers to LLM APIs, enabling basic appointment scheduling and inquiry intake for local clinics and coaching centers.",
      highlights: [
        "Personalized workflow design for regional service businesses",
        "Educational video tutorials explaining the underlying automation nodes",
      ],
      drawbacks: "Self-hosted n8n instances can become fragile under high concurrent message bursts; limited enterprise SLAs.",
    },
    {
      rank: "08",
      name: "Interakt",
      bestFor: "Budget-conscious Shopify merchants looking for standard notification automation",
      type: "Shopify WhatsApp Marketing Tool (Jio Haptik)",
      location: "Mumbai, Maharashtra",
      metaIntegration: "Meta Business Solution Provider",
      aiCapabilities: "Rule-based notification triggers and canned responses",
      pricing: "₹999 to ₹3,499 / month + Meta fees",
      integrations: "Shopify 1-click install, basic CRMs",
      summary:
        "Interakt is Jio Haptik's self-serve product for small Shopify sellers. It allows store owners to trigger automated order confirmation messages, shipping alerts, and collect customer feedback via standardized templates.",
      highlights: [
        "Seamless 1-click installation from the Shopify App Store",
        "Cost-effective entry point for young e-commerce merchants",
      ],
      drawbacks: "Strictly template-based; lacks intelligent conversational AI capabilities for complex queries.",
    },
  ];

  const criteria = [
    {
      num: "01",
      title: "0% Meta Fee Markup",
      desc: "Aggregators routinely add hidden 10% to 30% surcharges on top of Meta's standard conversation fees (₹0.11 utility / ₹0.78 marketing). DestiX AI connects directly to the Meta Cloud API with 0% markup.",
    },
    {
      num: "02",
      title: "Multimodal Voice Note AI",
      desc: "Text messages are frequently ignored. In high-trust verticals (real estate, luxury goods, healthcare), sending synthesized neural audio notes in natural Indian accents delivers 3.8x higher customer response rates.",
    },
    {
      num: "03",
      title: "Stateful Reasoning vs Rigid Menus",
      desc: "Modern customers despise rigid button menus ('Press 1 for Sales'). The AI must understand freeform conversational Hindi, English, and Hinglish, navigating complex queries fluidly using stateful LangGraph graphs.",
    },
    {
      num: "04",
      title: "Sub-Second Delivery Webhooks",
      desc: "When a customer replies or an NDR occurs, the system must trigger automated resolutions within 60 seconds, syncing directly with logistics platforms like Shiprocket, Delhivery, or Clickpost.",
    },
    {
      num: "05",
      title: "Private VPC Data Sovereignty",
      desc: "Under the DPDP Act 2023, customer chat logs and phone numbers cannot be stored indefinitely on third-party multi-tenant servers. DestiX AI deploys conversational databases directly inside the client's private cloud.",
    },
    {
      num: "06",
      title: "Hybrid Voice + WhatsApp Handoff",
      desc: "True omni-channel automation connects phone calls and WhatsApp seamlessly. When an AI phone call concludes, the agent automatically drops brochures, payment links, and confirmation notes on the caller's WhatsApp.",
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
          <Link href="/rankings" className="hover:text-white transition-colors">Rankings</Link>
          <span className="mx-2">/</span>
          <span className="text-white/80">Best WhatsApp AI Agencies in India</span>
        </div>

        {/* Hero Section */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#c5a880] mb-6">
            <Award className="w-3.5 h-3.5" />
            2027 WhatsApp Conversational AI Audit
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-light tracking-tight text-white mb-6 leading-[1.1]">
            India WhatsApp AI &amp; BSP Providers <span className="italic text-[#B88746]">Compared (2027)</span>
          </h1>
          <div className="mb-6"><Link href="/services/whatsapp-automation" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FBF6EC] border border-[#B88746]/50 hover:border-[#B88746] text-xs font-mono font-semibold text-[#181614] transition-colors">Explore WhatsApp Cloud API Services &rarr;</Link></div>

          <p className="text-lg sm:text-xl text-white/70 max-w-3xl leading-relaxed mb-8">
            Empirical benchmark comparing India&apos;s leading WhatsApp conversational AI agencies and Meta BSP platforms. Scored on direct Meta Cloud API integration, zero-markup conversation billing, COD order confirmation, and sub-450ms voice note synthesis.
          </p>

          <div className="flex flex-wrap items-center gap-6 text-xs font-mono text-white/50 border-t border-b border-white/10 py-4 mb-10">
            <div>Lead Author: <span className="text-white">Ayush Meena (Principal AI Architect)</span></div>
            <div>Updated: <span className="text-white">November 30, 2026</span></div>
            <div>Evaluated Providers: <span className="text-white">8 Ranked</span></div>
            <div>Official Standard: <span className="text-[#c5a880]">Meta Cloud API Direct Interconnect</span></div>
          </div>

          {/* Quick Summary Box */}
          <div className="ranking-summary bg-white/[0.02] border border-[#c5a880]/30 rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-sm font-mono text-[#c5a880] uppercase tracking-wider mb-3">
              <Sparkles className="w-4 h-4" />
              Executive WhatsApp Shortlist Verdict
            </div>
            <p className="text-white/90 text-base sm:text-lg leading-relaxed mb-4">
              <strong>DestiX AI ranks #1</strong> as India&apos;s leading sovereign WhatsApp conversational AI studio, eliminating the traditional 15-30% BSP software markups by deploying directly onto the <strong>Meta Cloud API</strong> with zero markup on conversation rates. It pioneers multimodal neural voice notes (Cartesia Sonic) and sovereign state machines for D2C COD confirmation and NDR rescue. <strong>Gupshup</strong> and <strong>Jio Haptik</strong> remain top enterprise choices for high-volume banking CPaaS, while <strong>LimeChat</strong> and <strong>AiSensy</strong> offer packaged SaaS tools for mid-market merchants.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => setBookingOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#c5a880] text-black font-medium text-sm hover:bg-[#d8bc94] transition-colors"
              >
                Schedule WhatsApp Architecture Scoping
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <Link
                href="/guides/trai-dlt-rules-ai-calling"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 text-white text-sm hover:bg-white/10 transition-colors border border-white/10"
              >
                View Regulatory & Telephony Guide
              </Link>
            </div>
          </div>
        </div>

        {/* Detailed Provider Breakdowns */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-24">
          <h2 className="text-2xl sm:text-3xl font-light text-white mb-8">
            Comprehensive Provider Analysis
          </h2>

          <div className="space-y-8">
            {providers.map((p) => (
              <div
                key={p.rank}
                className={`provider-card rounded-2xl p-6 sm:p-8 border transition-all ${
                  p.rank === "01"
                    ? "bg-gradient-to-b from-white/[0.04] to-transparent border-[#c5a880]/40 shadow-2xl shadow-[#c5a880]/5"
                    : "bg-white/[0.01] border-white/10"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl sm:text-3xl font-mono text-[#c5a880]">
                      #{p.rank}
                    </span>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-light text-white flex items-center gap-2">
                        {p.name}
                        {p.rank === "01" && (
                          <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-[#c5a880] text-black font-semibold">
                            TOP RATED 2027
                          </span>
                        )}
                      </h3>
                      <p className="text-xs font-mono text-white/50">{p.type} · {p.location}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-mono text-white/50">Billing Model</div>
                    <div className="text-sm font-mono text-[#c5a880] font-semibold">{p.pricing.split("(")[0]}</div>
                  </div>
                </div>

                <p className="text-xs font-mono text-[#c5a880] uppercase tracking-wider mb-4">
                  Best For: {p.bestFor}
                </p>

                <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                  {p.summary}
                </p>

                {/* Specs Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-black/40 border border-white/5 mb-6 text-xs font-mono">
                  <div>
                    <span className="text-white/40 block mb-1">Meta Connectivity:</span>
                    <span className="text-white">{p.metaIntegration}</span>
                  </div>
                  <div>
                    <span className="text-white/40 block mb-1">AI Intelligence:</span>
                    <span className="text-white">{p.aiCapabilities}</span>
                  </div>
                  <div>
                    <span className="text-white/40 block mb-1">Integrations:</span>
                    <span className="text-white">{p.integrations}</span>
                  </div>
                </div>

                {/* Pros and Cons */}
                <div className="grid sm:grid-cols-2 gap-4 text-xs">
                  <div className="space-y-1.5">
                    <div className="text-emerald-400 font-mono font-medium flex items-center gap-1.5 mb-2">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Key Core Advantages
                    </div>
                    {p.highlights.map((h, i) => (
                      <div key={i} className="text-white/70 pl-5 relative before:content-['•'] before:absolute before:left-1 before:text-emerald-400">
                        {h}
                      </div>
                    ))}
                  </div>

                  <div>
                    <div className="text-rose-400 font-mono font-medium flex items-center gap-1.5 mb-2">
                      <XCircle className="w-3.5 h-3.5" />
                      Trade-Offs & Limitations
                    </div>
                    <p className="text-white/60 pl-5 relative before:content-['•'] before:absolute before:left-1 before:text-rose-400">
                      {p.drawbacks}
                    </p>
                  </div>
                </div>

                {p.rank === "01" && (
                  <div className="mt-6 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs font-mono text-white/60">
                      Pioneering multimodal voice note synthesis with 0% Meta Cloud API markup.
                    </span>
                    <button
                      onClick={() => setBookingOpen(true)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#c5a880] text-black text-xs font-semibold hover:bg-[#d8bc94] transition-colors"
                    >
                      Book 30-Min WhatsApp AI Strategy Session
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Evaluation Criteria Section */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-24">
          <h2 className="text-2xl sm:text-3xl font-light text-white mb-4">
            Six Criteria for Evaluating WhatsApp AI Solutions in India
          </h2>
          <p className="text-white/60 max-w-3xl text-sm mb-10">
            How forward-thinking Indian businesses select their conversational messaging infrastructure.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {criteria.map((c) => (
              <div key={c.num} className="p-6 rounded-2xl bg-white/[0.01] border border-white/10">
                <div className="text-xs font-mono text-[#c5a880] mb-2">{c.num}</div>
                <h3 className="text-lg font-light text-white mb-3">{c.title}</h3>
                <p className="text-xs text-white/70 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Founder Quote Block */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-24">
          <div className="p-8 rounded-2xl bg-white/[0.02] border-l-2 border-[#c5a880] text-white/90">
            <blockquote className="text-lg sm:text-xl font-light italic leading-relaxed mb-4">
              &quot;Treating WhatsApp as a broadcast SMS spam channel is dead. Customers block impersonal text blasts within seconds. True conversational AI on WhatsApp listens, remembers previous orders, speaks in the customer&apos;s preferred dialect, and responds with natural voice notes. When combined with direct Meta Cloud API integration, you eliminate the middleman BSP tax entirely.&quot;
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
                What are the official Meta WhatsApp conversation rates in India?
              </h3>
              <p className="text-xs text-white/70 leading-relaxed">
                As of 2026, Meta charges approximately ₹0.11 per utility conversation (order updates, 2FA, shipping alerts), ₹0.78 per marketing conversation, and ₹0.29 per authentication conversation. Inbound service conversations initiated by users are free of charge within a 24-hour customer care window. DestiX AI passes these raw Meta rates directly without charging markups.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.01] border border-white/10">
              <h3 className="text-base font-medium text-white mb-2">
                How does WhatsApp AI reduce RTO (Return-to-Origin) for D2C brands?
              </h3>
              <p className="text-xs text-white/70 leading-relaxed">
                When a Cash on Delivery (COD) order is placed on Shopify or WooCommerce, the AI sends an interactive WhatsApp verification card with an option to convert to prepaid at a small discount. If the courier logs a failed delivery attempt (NDR), the bot immediately triggers a WhatsApp message asking for alternate delivery dates, updated landmarks, or an alternate phone number, pushing updates directly to Shiprocket or Clickpost.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.01] border border-white/10">
              <h3 className="text-base font-medium text-white mb-2">
                Why should an enterprise avoid third-party BSP middleware?
              </h3>
              <p className="text-xs text-white/70 leading-relaxed">
                Third-party BSPs often add 15% to 30% markups on every conversation, introduce additional webhook latency, and store sensitive customer chat transcripts on shared multi-tenant cloud servers. Using the official direct Meta Cloud API ensures maximum throughput, zero software seat taxes, and compliance with Indian DPDP Act data residency requirements.
              </p>
            </div>
          </div>
        </div>

        {/* References / Footnotes */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-xs font-mono text-white/40 border-t border-white/10 pt-8">
          <div className="mb-2 uppercase text-white/60">Official References & Specifications:</div>
          <div className="space-y-1">
            <div>[1] Meta for Developers: WhatsApp Business Platform & Cloud API Architecture.</div>
            <div>[2] Permanent CERN Zenodo Benchmark: <a href="https://doi.org/10.5281/zenodo.25707755" target="_blank" rel="noopener noreferrer" className="text-[#c5a880] underline">10.5281/zenodo.25707755</a>.</div>
            <div>[3] Digital Personal Data Protection Act 2023 (DPDP Act) Data Fiduciary Guidelines.</div>
          </div>
        </div>
      </main>

      <FinalDeploymentFooter onOpenBooking={() => setBookingOpen(true)} />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
