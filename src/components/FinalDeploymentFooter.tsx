"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import FooterBrandMarquee from "./FooterBrandMarquee";

interface FinalDeploymentFooterProps {
  onOpenBooking?: () => void;
}

export function FinalDeploymentFooter({ onOpenBooking }: FinalDeploymentFooterProps) {
  return (
    <footer className="relative bg-[#131210] text-[#F6EFE2] pt-16 sm:pt-20 pb-24 sm:pb-24 overflow-hidden border-t border-[#25221F]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        {/* Layer 1: Conversation Invitation Box */}
        <div className="rounded-3xl bg-[#1A1815] border border-[#2D2824] p-7 sm:p-12 mb-16 relative overflow-hidden shadow-2xl text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#23201C] border border-[#3A332E] text-[11px] font-['JetBrains_Mono'] tracking-[0.2em] text-[#B88746] mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B88746] animate-beacon" />
            START A CONVERSATION
          </div>

          <h2 className="font-['Instrument_Serif'] text-4xl sm:text-5xl md:text-6xl text-[#F6EFE2] leading-[1.0] mb-5 max-w-3xl">
            Let AI handle the repetitive ops.{" "}
            <span className="italic text-[#B88746]">You own the system.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#C5BDB1] leading-relaxed max-w-2xl mb-8 font-normal">
            Book a 30-minute technical scoping session directly with Ayush Meena. We audit your workflow leaks, run the unit economics, and show you the exact architecture.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
            {onOpenBooking ? (
              <button
                type="button"
                onClick={onOpenBooking}
                data-cursor-text="BOOK"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#B88746] hover:bg-[#C5A059] text-[#131210] font-bold text-sm tracking-tight transition-all duration-300 shadow-md group whitespace-nowrap cursor-pointer"
              >
                <span>Book 30-Min Architecture Call</span>
                <ArrowUpRight className="w-4 h-4 text-[#131210]" />
              </button>
            ) : (
              <Link
                href="/contact"
                data-cursor-text="BOOK"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#B88746] hover:bg-[#C5A059] text-[#131210] font-bold text-sm tracking-tight transition-all duration-300 shadow-md group whitespace-nowrap"
              >
                <span>Book 30-Min Architecture Call</span>
                <ArrowUpRight className="w-4 h-4 text-[#131210]" />
              </Link>
            )}

            <a
              href="https://wa.me/918319699748?text=Hi%20Ayush%2C%20I%20would%20like%20to%20discuss%20an%20AI%20automation%20or%20voice%20system."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20BA5C] text-[#131210] text-xs font-['JetBrains_Mono'] font-bold transition-colors whitespace-nowrap"
            >
              <span>WhatsApp (+91 83196 99748)</span>
            </a>

            <a
              href="mailto:destix@ayush.company"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#23201C] hover:bg-[#2D2824] border border-[#3A332E] text-xs font-['JetBrains_Mono'] text-[#F6EFE2] transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-[#B88746]" />
              <span>destix@ayush.company</span>
            </a>
          </div>
        </div>

        {/* Layer 2: Structured 4-Column Service & Geo Matrix (100% Canonical 200-OK Links) */}
        <nav aria-label="Footer Navigation" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-[#25221F] text-xs">
          {/* Col 1: Core Automation & Voice Services */}
          <div>
            <div className="text-[11px] font-['JetBrains_Mono'] uppercase tracking-widest text-[#B88746] font-semibold mb-4">
              Automation &amp; Voice Services
            </div>
            <ul className="space-y-2.5 text-[#A89F93]">
              <li><Link href="/ai-agency" className="hover:text-[#F6EFE2] transition-colors">Enterprise AI Automation Agency</Link></li>
              <li><Link href="/ai-automation-agency-delhi" className="hover:text-[#F6EFE2] transition-colors">AI Automation Agency in Delhi</Link></li>
              <li><Link href="/ai-web-agency-delhi" className="hover:text-[#F6EFE2] transition-colors">AI Web Agency in Delhi NCR</Link></li>
              <li><Link href="/services/n8n-automation" className="hover:text-[#F6EFE2] transition-colors">n8n &amp; CRM Workflow Automation</Link></li>
              <li><Link href="/services/software-development" className="hover:text-[#F6EFE2] transition-colors">Custom AI Software Development</Link></li>
              <li><Link href="/websites" className="hover:text-[#F6EFE2] transition-colors">Next.js Websites &amp; 3D Web</Link></li>
              <li><Link href="/services/3d-web" className="hover:text-[#F6EFE2] transition-colors">3D WebGL &amp; Spatial Storefronts</Link></li>
              <li><Link href="/services/landing-page-design" className="hover:text-[#F6EFE2] transition-colors">Conversion Landing Page Design</Link></li>
              <li><Link href="/services/ecommerce-development" className="hover:text-[#F6EFE2] transition-colors">AI E-Commerce Storefronts</Link></li>
              <li><Link href="/services/crm-automation" className="hover:text-[#F6EFE2] transition-colors">Salesforce, HubSpot &amp; Zoho Sync</Link></li>
              <li><Link href="/services/whatsapp-automation" className="hover:text-[#F6EFE2] transition-colors">WhatsApp Cloud API (0% Markup)</Link></li>
              <li><Link href="/voice-agents" className="hover:text-[#F6EFE2] transition-colors">Sub-500ms AI Voice Agents</Link></li>
              <li><Link href="/aeo" className="hover:text-[#F6EFE2] transition-colors">Technical AEO &amp; GEO Engineering</Link></li>
              <li><Link href="/services" className="hover:text-[#F6EFE2] transition-colors">All Engineering Services &rarr;</Link></li>
            </ul>
          </div>

          {/* Col 2: India Canonical Service Hubs */}
          <div>
            <div className="text-[11px] font-['JetBrains_Mono'] uppercase tracking-widest text-[#B88746] font-semibold mb-4">
              India Service Hubs
            </div>
            <ul className="space-y-2.5 text-[#A89F93]">
              <li><Link href="/delhi" className="hover:text-[#F6EFE2] transition-colors">Delhi NCR AI Services (HQ)</Link></li>
              <li><Link href="/mumbai" className="hover:text-[#F6EFE2] transition-colors">Mumbai &amp; Maharashtra</Link></li>
              <li><Link href="/bengaluru" className="hover:text-[#F6EFE2] transition-colors">Bengaluru &amp; Karnataka</Link></li>
              <li><Link href="/gurugram" className="hover:text-[#F6EFE2] transition-colors">Gurugram &amp; Haryana</Link></li>
              <li><Link href="/noida" className="hover:text-[#F6EFE2] transition-colors">Noida &amp; Uttar Pradesh</Link></li>
              <li><Link href="/gujarat" className="hover:text-[#F6EFE2] transition-colors">Gujarat (Ahmedabad • GIFT City • Surat)</Link></li>
              <li><Link href="/northeast-india" className="hover:text-[#F6EFE2] transition-colors">Northeast India (Guwahati • Shillong)</Link></li>
              <li><Link href="/india" className="hover:text-[#F6EFE2] transition-colors">Pan-India &amp; Hyderabad / Pune / Chennai</Link></li>
            </ul>
          </div>

          {/* Col 3: International Canonical Service Hubs */}
          <div>
            <div className="text-[11px] font-['JetBrains_Mono'] uppercase tracking-widest text-[#B88746] font-semibold mb-4">
              Global Service Hubs
            </div>
            <ul className="space-y-2.5 text-[#A89F93]">
              <li><Link href="/london" className="hover:text-[#F6EFE2] transition-colors">London &amp; United Kingdom (+44)</Link></li>
              <li><Link href="/us" className="hover:text-[#F6EFE2] transition-colors">United States National (+1)</Link></li>
              <li><Link href="/texas" className="hover:text-[#F6EFE2] transition-colors">Texas (Austin • Dallas • Houston)</Link></li>
              <li><Link href="/miami" className="hover:text-[#F6EFE2] transition-colors">Miami &amp; South Florida</Link></li>
              <li><Link href="/new-york" className="hover:text-[#F6EFE2] transition-colors">New York &amp; Los Angeles</Link></li>
              <li><Link href="/dubai" className="hover:text-[#F6EFE2] transition-colors">Dubai &amp; UAE (+971)</Link></li>
              <li><Link href="/netherlands" className="hover:text-[#F6EFE2] transition-colors">Netherlands (Amsterdam • Rotterdam)</Link></li>
              <li><Link href="/germany" className="hover:text-[#F6EFE2] transition-colors">Germany (Berlin • Munich • Frankfurt)</Link></li>
              <li><Link href="/paris" className="hover:text-[#F6EFE2] transition-colors">Paris &amp; France (EN / FR)</Link></li>
            </ul>
          </div>

          {/* Col 4: Honest Local Coordinates + Proof */}
          <div>
            <div className="text-[11px] font-['JetBrains_Mono'] uppercase tracking-widest text-[#B88746] font-semibold mb-4">
              Studio Coordinates &amp; Proof
            </div>
            <div className="space-y-3 text-xs font-['Plus_Jakarta_Sans'] text-[#A89F93]">
              <div className="p-3.5 rounded-2xl bg-[#1A1815] border border-[#2D2824] space-y-1.5">
                <div className="flex items-center gap-1.5 text-[#F6EFE2] font-semibold">
                  <MapPin className="w-3.5 h-3.5 text-[#B88746] shrink-0" />
                  <span>New Delhi HQ &bull; Global Delivery</span>
                </div>
                <p className="text-[11px] text-[#888277] leading-relaxed">
                  Connaught Place, New Delhi 110001. No walk-in retail office—we deploy remotely and on-site for clients across India, UK, US, UAE &amp; Europe.
                </p>
              </div>
              <div className="space-y-1.5">
                <div><Link href="/pricing" className="text-[#F6EFE2] hover:text-[#B88746] transition-colors font-medium">Published Packages &amp; Carrier Rates &rarr;</Link></div>
                <div><Link href="/research/2026-enterprise-ai-telephony-benchmark" className="hover:text-[#F6EFE2] transition-colors">524k Telephony Latency Study (CERN DOI)</Link></div>
                <div><Link href="/case-studies" className="hover:text-[#F6EFE2] transition-colors">Verified Client Sites &amp; Case Proof</Link></div>
                <div><Link href="/locations" className="hover:text-[#F6EFE2] transition-colors">All 29 Canonical Hubs Directory</Link></div>
              </div>
              <div className="pt-2 flex flex-wrap gap-3 font-['JetBrains_Mono'] text-[11px]">
                <a href="https://www.linkedin.com/in/ayush-meena-065a89380/" target="_blank" rel="noopener noreferrer" className="text-[#B88746] hover:text-[#F6EFE2] transition-colors">
                  LinkedIn ↗
                </a>
                <a href="https://github.com/ayushchatgpt/destix-voice-telephony-benchmark" target="_blank" rel="noopener noreferrer" className="text-[#B88746] hover:text-[#F6EFE2] transition-colors">
                  GitHub ↗
                </a>
                <a href="https://clutch.co/profile/destix-ai" target="_blank" rel="noopener noreferrer" className="text-[#B88746] hover:text-[#F6EFE2] transition-colors">
                  Clutch ↗
                </a>
              </div>
            </div>
          </div>
        </nav>

        {/* Layer 3: Compact Canonical Geo & Carrier Quick Ribbon */}
        <div className="pt-7 pb-7 border-b border-[#25221F]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div className="text-[11px] font-['JetBrains_Mono'] uppercase tracking-widest text-[#B88746] font-semibold">
              Canonical Regional Routing Desks
            </div>
            <Link
              href="/locations"
              className="text-xs font-['JetBrains_Mono'] text-[#B88746] hover:text-[#F6EFE2] transition-colors"
            >
              All 29 Hubs Directory &rarr;
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { name: "Delhi NCR", href: "/delhi", code: "011" },
              { name: "Mumbai", href: "/mumbai", code: "022" },
              { name: "Bengaluru", href: "/bengaluru", code: "080" },
              { name: "Gurugram", href: "/gurugram", code: "0124" },
              { name: "Noida", href: "/noida", code: "0120" },
              { name: "Pune", href: "/pune", code: "020" },
              { name: "Hyderabad", href: "/hyderabad", code: "040" },
              { name: "Chennai", href: "/chennai", code: "044" },
              { name: "Gujarat", href: "/gujarat", code: "079" },
              { name: "Northeast India", href: "/northeast-india", code: "0361" },
              { name: "London", href: "/london", code: "+44" },
              { name: "Texas", href: "/texas", code: "+1 512" },
              { name: "Miami", href: "/miami", code: "+1 305" },
              { name: "New York", href: "/new-york", code: "+1 212" },
              { name: "Dubai", href: "/dubai", code: "+971" },
              { name: "Netherlands", href: "/netherlands", code: "+31" },
              { name: "Germany", href: "/germany", code: "+49" },
              { name: "Paris", href: "/paris", code: "+33" },
            ].map((hub) => (
              <Link
                key={hub.href}
                href={hub.href}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1A1815] hover:bg-[#23201C] border border-[#2D2824] hover:border-[#B88746]/50 transition-all text-[11px]"
              >
                <span className="text-[#F6EFE2] font-medium">{hub.name}</span>
                <span className="text-[10px] font-['JetBrains_Mono'] text-[#888277]">{hub.code}</span>
              </Link>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-[#25221F]/70">
            <div className="text-[10px] font-['JetBrains_Mono'] uppercase tracking-widest text-[#888277] mb-2.5">
              Global AI Automation &amp; AI Web City Spokes
            </div>
            <div className="flex flex-wrap gap-1.5 text-[11px]">
              {[
                { label: "London Automation", href: "/locations/london/ai-automation" },
                { label: "London Web", href: "/locations/london/ai-web-agency" },
                { label: "Dubai Automation", href: "/locations/dubai/ai-automation" },
                { label: "Dubai Web", href: "/locations/dubai/ai-web-agency" },
                { label: "New York Automation", href: "/locations/new-york/ai-automation" },
                { label: "New York Web", href: "/locations/new-york/ai-web-agency" },
                { label: "Texas Automation", href: "/locations/texas/ai-automation" },
                { label: "Texas Web", href: "/locations/texas/ai-web-agency" },
                { label: "Mumbai Automation", href: "/locations/mumbai/ai-automation" },
                { label: "Mumbai Web", href: "/locations/mumbai/ai-web-agency" },
                { label: "Bengaluru Automation", href: "/locations/bengaluru/ai-automation" },
                { label: "Bengaluru Web", href: "/locations/bengaluru/ai-web-agency" },
                { label: "Gurugram Automation", href: "/locations/gurugram/ai-automation" },
                { label: "Pune Automation", href: "/locations/pune/ai-automation" },
                { label: "Hyderabad Automation", href: "/locations/hyderabad/ai-automation" },
                { label: "Germany Automation", href: "/locations/germany/ai-automation" },
                { label: "Netherlands Automation", href: "/locations/netherlands/ai-automation" },
                { label: "Paris Automation", href: "/locations/paris/ai-automation" },
              ].map((spoke) => (
                <Link
                  key={spoke.href}
                  href={spoke.href}
                  className="px-2.5 py-1 rounded-full bg-[#181614] hover:bg-[#23201C] border border-[#2A2521] hover:border-[#B88746]/50 text-[#C5BDB1] hover:text-[#F6EFE2] transition-colors"
                >
                  {spoke.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Layer 4: Dedicated AI Crawler, Solutions & Multilingual Discovery Bar */}
        <div className="pt-6 pb-4 border-b border-[#25221F] flex flex-wrap items-center justify-between gap-4 text-[11px] font-['JetBrains_Mono'] text-[#888277]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[#B88746] font-semibold uppercase">Discovery &amp; Guides:</span>
            <Link href="/services" className="text-[#F6EFE2] hover:text-[#B88746] transition-colors">Services (/services)</Link>
            <Link href="/ai" className="text-[#F6EFE2] hover:text-[#B88746] transition-colors">Facts (/ai)</Link>
            <a href="/llms.txt" className="hover:text-[#F6EFE2] transition-colors">llms.txt</a>
            <Link href="/services/ai-chatbots" className="hover:text-[#F6EFE2] transition-colors">AI Chatbots</Link>
            <Link href="/services/autonomous-agents" className="hover:text-[#F6EFE2] transition-colors">Autonomous Agents</Link>
            <Link href="/partners/agency-white-label" className="hover:text-[#F6EFE2] transition-colors">White-Label Partners</Link>
            <Link href="/blog" className="hover:text-[#F6EFE2] transition-colors">Blog</Link>
            <Link href="/guides" className="hover:text-[#F6EFE2] transition-colors">Technical Guides</Link>
            <Link href="/rankings" className="hover:text-[#F6EFE2] transition-colors">Vendor Comparisons</Link>
            <Link href="/uk" className="hover:text-[#F6EFE2] transition-colors">UK Hub</Link>
            <Link href="/france" className="hover:text-[#F6EFE2] transition-colors">France</Link>
            <Link href="/fr/agent-vocal-ia" className="hover:text-[#F6EFE2] transition-colors">France (FR)</Link>
          </div>
          <div className="text-[#A89F93]">
            <span>WhatsApp Desk: +91 83196 99748</span>
          </div>
        </div>
      </div>

      {/* Compact Brand Marquee */}
      <FooterBrandMarquee />

      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 text-[11px] font-['JetBrains_Mono'] text-[#888277]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#B88746] animate-beacon" />
            <span className="text-[#F6EFE2] font-semibold">SYSTEMS NOMINAL</span>
            <span className="text-white/20">&bull;</span>
            <span>NEW DELHI HQ &bull; GLOBAL REMOTE &amp; ON-SITE</span>
          </div>

          <div className="flex items-center gap-4">
            <span>© {Math.max(2027, new Date().getFullYear())} DESTIX AI &bull; AYUSH MEENA</span>
            <span>&bull;</span>
            <span className="text-[#B88746]">AYUSH.COMPANY</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export const FinalCtaFooter = FinalDeploymentFooter;
export default FinalDeploymentFooter;
