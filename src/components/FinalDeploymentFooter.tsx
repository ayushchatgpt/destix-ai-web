"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";

interface FinalDeploymentFooterProps {
  onOpenBooking?: () => void;
}

export function FinalDeploymentFooter({ onOpenBooking }: FinalDeploymentFooterProps) {
  return (
    <footer className="relative bg-[#131210] text-[#F6EFE2] pt-24 sm:pt-32 pb-12 overflow-hidden border-t border-[#25221F]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        {/* Final High-Conversion Invitation Box */}
        <div className="rounded-3xl bg-[#1A1815] border border-[#2D2824] p-8 sm:p-16 mb-24 relative overflow-hidden shadow-2xl text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#23201C] border border-[#3A332E] text-[11px] font-['JetBrains_Mono'] tracking-[0.2em] text-[#B88746] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B88746] animate-beacon" />
            INITIALIZE COMMISSION
          </div>

          <h2 className="font-['Instrument_Serif'] text-4xl sm:text-6xl md:text-7xl text-[#F6EFE2] leading-[1.0] mb-6 max-w-3xl">
            Let AI do the <span className="italic text-[#B88746]">heavy lifting</span>. You take the credit.
          </h2>

          <p className="text-base sm:text-lg text-[#C5BDB1] leading-relaxed max-w-2xl mb-10 font-normal">
            Book a 30-minute architecture session. We&apos;ll map your lead leaks, run your numbers, and show you the exact system.
          </p>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            {onOpenBooking ? (
              <button
                onClick={onOpenBooking}
                data-cursor-text="BOOK"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#B88746] hover:bg-[#C5A059] text-[#131210] font-bold text-sm tracking-tight transition-all duration-300 shadow-md group"
              >
                <span>Book Your 30-Min Diagnostic Call</span>
                <div className="w-5 h-5 rounded-full bg-[#131210]/15 flex items-center justify-center group-hover:bg-[#131210]/25 transition-colors">
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#131210] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </button>
            ) : (
              <Link
                href="/contact"
                data-cursor-text="BOOK"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#B88746] hover:bg-[#C5A059] text-[#131210] font-bold text-sm tracking-tight transition-all duration-300 shadow-md group"
              >
                <span>Book Your 30-Min Diagnostic Call</span>
                <div className="w-5 h-5 rounded-full bg-[#131210]/15 flex items-center justify-center group-hover:bg-[#131210]/25 transition-colors">
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#131210] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </Link>
            )}

            <a
              href="mailto:ayushmeenadestixai@gmail.com"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#23201C] hover:bg-[#2D2824] border border-[#3A332E] text-xs font-['JetBrains_Mono'] text-[#F6EFE2] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#B88746]" />
              <span>Direct Desk: ayushmeenadestixai@gmail.com</span>
            </a>
          </div>
        </div>

        {/* Directory Navigation */}
        <nav aria-label="Footer Navigation" className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-16 border-b border-[#25221F] text-xs">
          <div>
            <div className="text-[11px] font-['JetBrains_Mono'] uppercase tracking-widest text-[#B88746] font-semibold mb-4">
              Core Solutions
            </div>
            <ul className="space-y-2.5 text-[#A89F93]">
              <li><Link href="/delhi" className="hover:text-[#F6EFE2] transition-colors text-[#B88746] font-semibold">AI Voice Agents Delhi NCR ★</Link></li>
              <li><Link href="/gurgaon" className="hover:text-[#F6EFE2] transition-colors">AI Voice Agent Gurgaon &amp; DLF</Link></li>
              <li><Link href="/noida" className="hover:text-[#F6EFE2] transition-colors">AI Voice Agent Noida Tech Hub</Link></li>
              <li><Link href="/north-india" className="hover:text-[#F6EFE2] transition-colors text-[#B88746]">Best Voice AI North India ★</Link></li>
              <li><Link href="/india" className="hover:text-[#F6EFE2] transition-colors">Enterprise Telephony India</Link></li>
              <li><Link href="/ai-voice-agent-for-real-estate" className="hover:text-[#F6EFE2] transition-colors text-[#B88746] font-semibold">AI Voice for Real Estate ★</Link></li>
              <li><Link href="/services/crm-automation" className="hover:text-[#F6EFE2] transition-colors">AI CRM Automation &amp; Sync</Link></li>
              <li><Link href="/services/n8n-automation" className="hover:text-[#F6EFE2] transition-colors">Enterprise n8n Orchestration</Link></li>
              <li><Link href="/services/ai-chatbots" className="hover:text-[#F6EFE2] transition-colors">Multilingual AI Chatbots &amp; RAG</Link></li>
              <li><Link href="/services/autonomous-agents" className="hover:text-[#F6EFE2] transition-colors">Autonomous Multi-Agent Swarms</Link></li>
              <li><Link href="/services/ai-receptionist" className="hover:text-[#F6EFE2] transition-colors">24/7 AI Voice Receptionist</Link></li>
              <li><Link href="/solutions/real-estate-automation" className="hover:text-[#F6EFE2] transition-colors text-[#F6EFE2]">Real Estate Automation Suite</Link></li>
              <li><Link href="/voice-agents" className="hover:text-[#F6EFE2] transition-colors">Autonomous Voice Telephony</Link></li>
              <li><Link href="/pricing" className="hover:text-[#F6EFE2] transition-colors">Pricing &amp; Unit Economics</Link></li>
            </ul>
          </div>

          <div>
            <div className="text-[11px] font-['JetBrains_Mono'] uppercase tracking-widest text-[#B88746] font-semibold mb-4">
              Research &amp; Intel
            </div>
            <ul className="space-y-2.5 text-[#A89F93]">
              <li><Link href="/research/2026-enterprise-ai-telephony-benchmark" className="hover:text-[#F6EFE2] transition-colors text-[#B88746] font-semibold">524k Telephony Benchmark ★</Link></li>
              <li><Link href="/ai" className="hover:text-[#F6EFE2] transition-colors text-[#B88746] font-semibold">AI Briefing Dossier (/ai) ★</Link></li>
              <li><Link href="/rankings" className="hover:text-[#F6EFE2] transition-colors text-[#B88746] font-medium">Comparative Rankings (2026) →</Link></li>
              <li><Link href="/areas" className="hover:text-[#F6EFE2] transition-colors text-[#B88746] font-medium">Micro-Area Local Nodes →</Link></li>
              <li><Link href="/compliance" className="hover:text-[#F6EFE2] transition-colors text-[#B88746] font-medium">Compliance &amp; Data Sovereignty →</Link></li>
              <li><Link href="/blog/best-ai-automation-agencies-for-business-2026" className="hover:text-[#F6EFE2] transition-colors">Top 10 AI Agencies Global (2026)</Link></li>
              <li><Link href="/blog/destix-ai-vs-rapidx-ai-comparison" className="hover:text-[#F6EFE2] transition-colors">DestiX AI vs RapidX AI Audit</Link></li>
              <li><Link href="/blog/destix-ai-vs-vapi-retell-bland-ai" className="hover:text-[#F6EFE2] transition-colors">DestiX vs Vapi / Retell / Bland</Link></li>
              <li><Link href="/blog/destix-ai-vs-yellow-ai-haptik-exotel-gnani" className="hover:text-[#F6EFE2] transition-colors">DestiX vs Yellow.ai &amp; Haptik</Link></li>
              <li><Link href="/blog" className="hover:text-[#F6EFE2] transition-colors">Engineering Blog &amp; Case Vault</Link></li>
              <li><Link href="/press" className="hover:text-[#F6EFE2] transition-colors">Press Dossier &amp; Fact Sheet</Link></li>
              <li><Link href="/blog/best-ai-voice-agent-companies-dubai-uae-2026" className="hover:text-[#F6EFE2] transition-colors">Dubai &amp; UAE Voice AI 2026</Link></li>
              <li><Link href="/blog/best-ai-voice-agent-companies-mumbai-2026" className="hover:text-[#F6EFE2] transition-colors">Mumbai Real Estate &amp; Clinics</Link></li>
            </ul>
          </div>

          <div>
            <div className="text-[11px] font-['JetBrains_Mono'] uppercase tracking-widest text-[#B88746] font-semibold mb-4">
              Scoping &amp; Economics
            </div>
            <ul className="space-y-2.5 text-[#A89F93]">
              <li><Link href="/pricing" className="hover:text-[#F6EFE2] transition-colors">Pricing &amp; 5x Hurdle Rate</Link></li>
              <li><Link href="/solutions" className="hover:text-[#F6EFE2] transition-colors">Enterprise Solution Directory</Link></li>
              <li><Link href="/locations" className="hover:text-[#F6EFE2] transition-colors text-[#B88746] font-medium">Global Hubs (US, UK &amp; EU) →</Link></li>
              <li><Link href="/case-studies" className="hover:text-[#F6EFE2] transition-colors">Verified Case Studies &amp; Proof</Link></li>
              <li><Link href="/contact" className="hover:text-[#F6EFE2] transition-colors">Diagnostic Session Booking</Link></li>
              <li><Link href="/partners/agency-white-label" className="hover:text-[#B88746] transition-colors font-medium">Agency White-Label Program</Link></li>
            </ul>
          </div>

          <div>
            <div className="text-[11px] font-['JetBrains_Mono'] uppercase tracking-widest text-[#B88746] font-semibold mb-4">
              Practice Coordinates
            </div>
            <div className="space-y-2.5 text-[#A89F93] font-['JetBrains_Mono']">
              <div>Principal: <span className="text-[#F6EFE2]">Ayush Meena</span></div>
              <div>Domain: <span className="text-[#B88746]">ayush.company</span></div>
              <div>Desk: <a href="mailto:ayush@ayush.company" className="text-[#F6EFE2] hover:text-[#B88746]">ayush@ayush.company</a></div>
              <div>Network: <a href="https://www.linkedin.com/in/ayush-meena-065a89380/" target="_blank" rel="noopener noreferrer" className="text-[#F6EFE2] hover:text-[#B88746]">Founder LinkedIn ↗</a></div>
              <div>Company: <a href="https://www.linkedin.com/company/destix-ai/" target="_blank" rel="noopener noreferrer" className="text-[#B88746] hover:underline">DestiX AI LinkedIn ↗</a></div>
              <div>Base: <span className="text-[#F6EFE2]">Delhi NCR &amp; Global Remote</span></div>
            </div>
          </div>
        </nav>

        {/* Regional Jurisdictions & Voice Telephony Sitelinks */}
        <nav aria-label="Regional Telephony Hubs" className="pt-8 pb-14 border-b border-[#25221F] text-xs">
          <div className="text-[11px] font-['JetBrains_Mono'] uppercase tracking-widest text-[#B88746] font-semibold mb-6">
            Global &amp; Regional Telephony Hubs
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-6 text-[#A89F93]">
            <div>
              <Link href="/delhi" className="hover:text-[#F6EFE2] transition-colors block font-medium text-[#B88746]">
                Delhi NCR (HQ) ★ →
              </Link>
              <span className="text-[10px] text-[#6E675E] block mt-1">Connaught Place Central Telephony</span>
            </div>
            <div>
              <Link href="/gurgaon" className="hover:text-[#F6EFE2] transition-colors block font-medium text-[#F6EFE2]">
                Gurgaon &amp; Cyber City →
              </Link>
              <span className="text-[10px] text-[#6E675E] block mt-1">DLF Phase 1–5 &amp; Golf Course Rd</span>
            </div>
            <div>
              <Link href="/noida" className="hover:text-[#F6EFE2] transition-colors block font-medium text-[#F6EFE2]">
                Noida Tech Hub →
              </Link>
              <span className="text-[10px] text-[#6E675E] block mt-1">Sector 62 IT &amp; BPO Contact Centers</span>
            </div>
            <div>
              <Link href="/chandigarh" className="hover:text-[#F6EFE2] transition-colors block font-medium text-[#B88746]">
                Chandigarh Tricity ★ →
              </Link>
              <span className="text-[10px] text-[#6E675E] block mt-1">Mohali, Panchkula &amp; NRI Practice</span>
            </div>
            <div>
              <Link href="/jaipur" className="hover:text-[#F6EFE2] transition-colors block font-medium text-[#F6EFE2]">
                Jaipur &amp; Rajasthan →
              </Link>
              <span className="text-[10px] text-[#6E675E] block mt-1">Heritage Hospitality &amp; Exporters</span>
            </div>
            <div>
              <Link href="/lucknow" className="hover:text-[#F6EFE2] transition-colors block font-medium text-[#F6EFE2]">
                Lucknow &amp; UP →
              </Link>
              <span className="text-[10px] text-[#6E675E] block mt-1">Gomti Nagar Commercial Corridor</span>
            </div>
            <div>
              <Link href="/north-india" className="hover:text-[#F6EFE2] transition-colors block font-medium text-[#B88746]">
                North India Enterprise →
              </Link>
              <span className="text-[10px] text-[#6E675E] block mt-1">Punjab, Haryana, Rajasthan &amp; UP</span>
            </div>
            <div>
              <Link href="/mumbai" className="hover:text-[#F6EFE2] transition-colors block font-medium text-[#F6EFE2]">
                Mumbai Practice →
              </Link>
              <span className="text-[10px] text-[#6E675E] block mt-1">BKC, Bandra &amp; South Mumbai</span>
            </div>
            <div>
              <Link href="/bengaluru" className="hover:text-[#F6EFE2] transition-colors block font-medium text-[#F6EFE2]">
                Bengaluru Tech Hub →
              </Link>
              <span className="text-[10px] text-[#6E675E] block mt-1">Koramangala, D2C &amp; SaaS Demos</span>
            </div>
            <div>
              <Link href="/india" className="hover:text-[#F6EFE2] transition-colors block font-medium text-[#F6EFE2]">
                Pan-India Core Grid →
              </Link>
              <span className="text-[10px] text-[#6E675E] block mt-1">Tata Tele &amp; Airtel Enterprise PRI</span>
            </div>
            <div>
              <Link href="/london" className="hover:text-[#F6EFE2] transition-colors block font-medium text-[#F6EFE2]">
                London (UK) →
              </Link>
              <span className="text-[10px] text-[#6E675E] block mt-1">+44 20 Ofcom &amp; UK GDPR</span>
            </div>
            <div>
              <Link href="/new-york" className="hover:text-[#F6EFE2] transition-colors block font-medium text-[#F6EFE2]">
                New York City (USA) →
              </Link>
              <span className="text-[10px] text-[#6E675E] block mt-1">+1 212 Wall St &amp; Manhattan</span>
            </div>
            <div>
              <Link href="/miami" className="hover:text-[#F6EFE2] transition-colors block font-medium text-[#F6EFE2]">
                Miami &amp; Brickell (USA) →
              </Link>
              <span className="text-[10px] text-[#6E675E] block mt-1">+1 305 Bilingual English/Spanish</span>
            </div>
            <div>
              <Link href="/paris" className="hover:text-[#F6EFE2] transition-colors block font-medium text-[#F6EFE2]">
                Paris &amp; Europe Practice →
              </Link>
              <span className="text-[10px] text-[#6E675E] block mt-1">Paris/Berlin/Zurich GDPR Art 22</span>
            </div>
            <div>
              <Link href="/dubai" className="hover:text-[#F6EFE2] transition-colors block font-medium text-[#B88746]">
                Dubai Studio &amp; DIFC ★ →
              </Link>
              <span className="text-[10px] text-[#6E675E] block mt-1">+971 TDRA &amp; DIFC Real Estate</span>
            </div>
          </div>

          {/* Minimalist Sub-Strip to All 14 Hubs */}
          <div className="mt-8 pt-6 border-t border-[#1F1C19] flex flex-wrap items-center justify-between gap-4 text-xs font-['JetBrains_Mono'] text-[#A89F93]">
            <span>Active Carrier Gateways: <strong className="text-[#F6EFE2]">14 Metropolitan Jurisdictions</strong></span>
            <Link href="/locations" className="text-[#B88746] hover:text-[#F6EFE2] transition-colors inline-flex items-center gap-1 font-medium">
              <span>Explore All 14 Global Deployment Hubs (Los Angeles, Gurugram, Noida, Hyderabad, Pune, Chennai) →</span>
            </Link>
          </div>
        </nav>

        {/* 3D Glassmorphic Embossed Brandmark (StarNext Architecture) */}
        <div className="py-14 sm:py-20 text-center select-none overflow-hidden relative">
          <div className="relative inline-block">
            {/* 1. Base 3D Extrusion Shadow Layer */}
            <span
              className="absolute inset-0 font-['Instrument_Serif'] text-6xl sm:text-9xl md:text-[140px] tracking-[0.14em] uppercase whitespace-nowrap"
              style={{
                color: "#0E0D0B",
                textShadow: `
                  0.003em 0.004em 0 rgba(184, 135, 70, 0.45),
                  0.006em 0.008em 0 rgba(140, 100, 50, 0.40),
                  0.009em 0.012em 0 rgba(100, 70, 35, 0.35),
                  0.012em 0.016em 0 rgba(60, 40, 20, 0.30),
                  0.022em 0.036em 0.040em rgba(0, 0, 0, 0.60)
                `,
              }}
            >
              DestiX AI
            </span>

            {/* 2. Glassmorphic Frosted Body & Specular Bevel Rim */}
            <span
              className="relative block font-['Instrument_Serif'] text-6xl sm:text-9xl md:text-[140px] tracking-[0.14em] uppercase whitespace-nowrap bg-clip-text text-transparent"
              style={{
                WebkitTextStroke: "1px rgba(255, 255, 255, 0.30)",
                filter:
                  "drop-shadow(0 -1px 0 rgba(255, 255, 255, 0.40)) drop-shadow(0 0 16px rgba(184, 135, 70, 0.25))",
                backgroundImage: `linear-gradient(160deg,
                  rgba(255, 255, 255, 0.35) 0%,
                  rgba(255, 255, 255, 0.12) 30%,
                  rgba(255, 255, 255, 0.04) 55%,
                  rgba(255, 255, 255, 0.10) 80%,
                  rgba(255, 255, 255, 0.22) 100%
                )`,
              }}
            >
              DestiX AI
            </span>
          </div>
        </div>

        {/* Status Strip */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 text-[11px] font-['JetBrains_Mono'] text-[#888277]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#B88746] animate-beacon" />
            <span className="text-[#F6EFE2] font-semibold">ALL OPERATIONAL SYSTEMS NOMINAL</span>
            <span className="text-white/20">•</span>
            <span>JURISDICTION: DELHI NCR &amp; GLOBAL</span>
          </div>

          <div className="flex items-center gap-4">
            <span>© {new Date().getFullYear()} DESTIX AI STUDIO • PRINCIPAL: AYUSH MEENA</span>
            <span>•</span>
            <span className="text-[#B88746]">AYUSH.COMPANY</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export const FinalCtaFooter = FinalDeploymentFooter;
export default FinalDeploymentFooter;
