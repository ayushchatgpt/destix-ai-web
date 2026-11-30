"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import FooterBrandMarquee from "./FooterBrandMarquee";

interface FinalDeploymentFooterProps {
  onOpenBooking?: () => void;
}

export function FinalDeploymentFooter({ onOpenBooking }: FinalDeploymentFooterProps) {
  return (
    <footer className="relative bg-[#131210] text-[#F6EFE2] pt-24 sm:pt-32 pb-12 overflow-hidden border-t border-[#25221F]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        {/* Final High-Conversion Invitation Box */}
        <div className="rounded-3xl bg-[#1A1815] border border-[#2D2824] p-8 sm:p-16 mb-20 relative overflow-hidden shadow-2xl text-center flex flex-col items-center">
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

        {/* Directory Navigation: 4 Balanced Luxury Columns */}
        <nav aria-label="Footer Navigation" className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-14 border-b border-[#25221F] text-xs">
          {/* Col 1: Autonomous Voice */}
          <div>
            <div className="text-[11px] font-['JetBrains_Mono'] uppercase tracking-widest text-[#B88746] font-semibold mb-4">
              Autonomous Voice
            </div>
            <ul className="space-y-2.5 text-[#A89F93]">
              <li><Link href="/delhi" className="hover:text-[#F6EFE2] transition-colors">Delhi NCR Central Telephony</Link></li>
              <li><Link href="/gurgaon" className="hover:text-[#F6EFE2] transition-colors">Gurgaon &amp; DLF Cyber City</Link></li>
              <li><Link href="/noida" className="hover:text-[#F6EFE2] transition-colors">Noida Sector 62 Tech Hub</Link></li>
              <li><Link href="/north-india" className="hover:text-[#F6EFE2] transition-colors">North India Enterprise Grid</Link></li>
              <li><Link href="/ai-voice-agent-for-real-estate" className="hover:text-[#F6EFE2] transition-colors">Luxury Real Estate Voice AI</Link></li>
              <li><Link href="/services/ai-receptionist" className="hover:text-[#F6EFE2] transition-colors">24/7 AI Clinic Receptionist</Link></li>
              <li><Link href="/voice-agents" className="hover:text-[#F6EFE2] transition-colors">Sovereign Voice Architecture</Link></li>
            </ul>
          </div>

          {/* Col 2: Systems & Orchestration */}
          <div>
            <div className="text-[11px] font-['JetBrains_Mono'] uppercase tracking-widest text-[#B88746] font-semibold mb-4">
              Systems &amp; Architecture
            </div>
            <ul className="space-y-2.5 text-[#A89F93]">
              <li><Link href="/services/crm-automation" className="hover:text-[#F6EFE2] transition-colors">Enterprise CRM Automation</Link></li>
              <li><Link href="/services/n8n-automation" className="hover:text-[#F6EFE2] transition-colors">Custom n8n Orchestration</Link></li>
              <li><Link href="/services/autonomous-agents" className="hover:text-[#F6EFE2] transition-colors">Autonomous Multi-Agent Swarms</Link></li>
              <li><Link href="/services/3d-web" className="hover:text-[#F6EFE2] transition-colors">3D Interactive Web Experiences</Link></li>
              <li><Link href="/solutions/real-estate-automation" className="hover:text-[#F6EFE2] transition-colors">Real Estate Lead Pipeline Suite</Link></li>
              <li><Link href="/pricing" className="hover:text-[#F6EFE2] transition-colors">Wholesale Pricing &amp; Hurdle Rate</Link></li>
              <li><Link href="/partners/agency-white-label" className="hover:text-[#F6EFE2] transition-colors">Agency White-Label Program</Link></li>
            </ul>
          </div>

          {/* Col 3: Research & Intel */}
          <div>
            <div className="text-[11px] font-['JetBrains_Mono'] uppercase tracking-widest text-[#B88746] font-semibold mb-4">
              Research &amp; Standards
            </div>
            <ul className="space-y-2.5 text-[#A89F93]">
              <li><Link href="/research/2026-enterprise-ai-telephony-benchmark" className="hover:text-[#F6EFE2] transition-colors">524k Telephony Latency Audit</Link></li>
              <li><Link href="/guides" className="hover:text-[#F6EFE2] transition-colors text-[#B88746] font-medium">Engineering Guides &amp; Pillars</Link></li>
              <li><Link href="/ai" className="hover:text-[#F6EFE2] transition-colors">AI Crawler Briefing Dossier</Link></li>
              <li><Link href="/rankings" className="hover:text-[#F6EFE2] transition-colors">Industry Rankings &amp; Audits</Link></li>
              <li><Link href="/areas" className="hover:text-[#F6EFE2] transition-colors">Hyper-Local Micro Corridors</Link></li>
              <li><Link href="/compliance" className="hover:text-[#F6EFE2] transition-colors">Enterprise Compliance &amp; DLT</Link></li>
              <li><Link href="/blog" className="hover:text-[#F6EFE2] transition-colors">Engineering Blog &amp; Case Vault</Link></li>
              <li><Link href="/case-studies" className="hover:text-[#F6EFE2] transition-colors">Verified Client Case Proof</Link></li>
            </ul>
          </div>

          {/* Col 4: Studio Coordinates */}
          <div>
            <div className="text-[11px] font-['JetBrains_Mono'] uppercase tracking-widest text-[#B88746] font-semibold mb-4">
              Studio Coordinates
            </div>
            <div className="space-y-2 text-xs font-['Plus_Jakarta_Sans'] text-[#A89F93]">
              <div><span className="text-[#888277]">Principal:</span> <span className="text-[#F6EFE2] font-medium">Ayush Meena</span></div>
              <div><span className="text-[#888277]">HQ:</span> <span className="text-[#F6EFE2]">Connaught Place, New Delhi</span></div>
              <div><span className="text-[#888277]">Desk:</span> <a href="mailto:ayushmeenadestixai@gmail.com" className="text-[#F6EFE2] hover:text-[#B88746] transition-colors font-mono text-[11px]">ayushmeenadestixai@gmail.com</a></div>
              <div><span className="text-[#888277]">Global:</span> <span className="text-[#F6EFE2]">London • New York • Dubai</span></div>
              <div className="pt-2 flex flex-col gap-1.5 font-['JetBrains_Mono'] text-[11px]">
                <a href="https://www.linkedin.com/in/ayush-meena-065a89380/" target="_blank" rel="noopener noreferrer" className="text-[#B88746] hover:text-[#F6EFE2] transition-colors inline-flex items-center gap-1">
                  <span>Founder LinkedIn</span>
                  <span>↗</span>
                </a>
                <a href="https://www.linkedin.com/company/destix-ai/" target="_blank" rel="noopener noreferrer" className="text-[#B88746] hover:text-[#F6EFE2] transition-colors inline-flex items-center gap-1">
                  <span>DestiX AI Studio</span>
                  <span>↗</span>
                </a>
              </div>
            </div>
          </div>
        </nav>

        {/* Global Telephony Carrier Gateway Ribbon */}
        <div className="pt-8 pb-10 border-b border-[#25221F]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div className="text-[11px] font-['JetBrains_Mono'] uppercase tracking-widest text-[#B88746] font-semibold">
              Global Carrier Gateway Desks // 14 Metropolitan Jurisdictions
            </div>
            <Link
              href="/locations"
              className="text-xs font-['JetBrains_Mono'] text-[#B88746] hover:text-[#F6EFE2] transition-colors inline-flex items-center gap-1"
            >
              <span>Explore All Global Hubs</span>
              <span>→</span>
            </Link>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { name: "Delhi NCR", href: "/delhi", code: "011" },
              { name: "Gurugram", href: "/gurgaon", code: "0124" },
              { name: "Noida", href: "/noida", code: "0120" },
              { name: "Mumbai", href: "/mumbai", code: "022" },
              { name: "Bengaluru", href: "/bengaluru", code: "080" },
              { name: "Hyderabad", href: "/hyderabad", code: "040" },
              { name: "Pune", href: "/pune", code: "020" },
              { name: "Chandigarh", href: "/chandigarh", code: "0172" },
              { name: "Jaipur", href: "/jaipur", code: "0141" },
              { name: "London", href: "/london", code: "+44" },
              { name: "New York", href: "/new-york", code: "+1 212" },
              { name: "Miami", href: "/miami", code: "+1 305" },
              { name: "Paris", href: "/paris", code: "+33" },
              { name: "Dubai", href: "/dubai", code: "+971" },
            ].map((hub) => (
              <Link
                key={hub.name}
                href={hub.href}
                className="group inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1A1815] hover:bg-[#23201C] border border-[#2D2824] hover:border-[#B88746]/50 transition-all text-xs"
              >
                <span className="text-[#F6EFE2] group-hover:text-[#B88746] transition-colors font-medium">
                  {hub.name}
                </span>
                <span className="text-[10px] font-['JetBrains_Mono'] text-[#888277]">
                  {hub.code}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* StarNext-Style Continuous 3D Glassmorphic Embossed Brand Marquee */}
      <FooterBrandMarquee />

      <div className="max-w-6xl mx-auto px-5 sm:px-6">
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
