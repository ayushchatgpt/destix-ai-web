"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CANONICAL_LOCATIONS_REGISTRY } from "@/data/locations";
import { getLocationAutomationPath, getLocationWebPath } from "@/data/locationSpokes";
import Header from "@/components/Header";
import FinalDeploymentFooter from "@/components/FinalDeploymentFooter";
import BookingModal from "@/components/BookingModal";
import {
  PhoneCall,
  Building2,
  Cpu,
  Database,
  Car,
  Factory,
  Flag,
  Landmark,
  Sun,
  Film,
  Crown,
  Building,
  Globe,
  MapPin,
  ArrowUpRight,
  Radio,
  Zap,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Sparkles,
} from "lucide-react";

export interface LocationItem {
  city: string;
  region: string;
  title: string;
  desc: string;
  href: string;
  icon: React.ElementType;
  stats: string;
}

export interface MarketSection {
  name: string;
  badge: string;
  description: string;
  locations: LocationItem[];
}

export default function LocationsHubPage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [activeMarket, setActiveMarket] = useState<string>("All");

  const sections: MarketSection[] = [
    {
      name: "India",
      badge: "National Telephony Grid • TRAI & DLT Compliant",
      description:
        "Sub-45s speed-to-lead and localized voice agents operating across Hindi, English, Tamil, Telugu, and Marathi.",
      locations: [
        {
          city: "Delhi NCR (HQ)",
          region: "National Capital Region (Connaught Place, South Delhi)",
          title: "Enterprise AI Voice Agents & Inbound Telephony",
          desc: "Autonomous voice systems replacing offshore call queues with sub-435ms P50 latency and sub-45-second inbound speed-to-lead for enterprise service companies and brokers.",
          href: "/delhi",
          icon: PhoneCall,
          stats: "HQ • 435ms P50 Latency",
        },
        {
          city: "Gurgaon",
          region: "Haryana (DLF Phase 1–5, Cyber City & Golf Course Rd)",
          title: "AI Voice Agents for Luxury Real Estate & Tech",
          desc: "Sub-435ms speed-to-lead voice qualification for high-ticket property brokers, NRI investors, and Cyber City technology enterprises.",
          href: "/gurugram",
          icon: Building2,
          stats: "DLF & Cyber City Hub",
        },
        {
          city: "Noida",
          region: "Uttar Pradesh (Sector 62 IT Corridor & Greater Noida)",
          title: "AI Voice Agents for BPO & IT Enterprises",
          desc: "Automated front-desk triage, customer support call deflection, and outbound lead engagement for Noida IT corridor businesses.",
          href: "/noida",
          icon: Cpu,
          stats: "Sector 62 IT Corridor",
        },
        {
          city: "North India",
          region: "Regional Enterprise Network (Punjab, Haryana, Rajasthan, UP)",
          title: "AI Automation & Voice Services in North India",
          desc: "Sovereign CRM automation and voice telephony operating across English, pure Hindi, and conversational North Indian Hinglish with direct carrier PRI trunks.",
          href: "/north-india",
          icon: Landmark,
          stats: "North India Regional Grid",
        },
        {
          city: "Gujarat (Ahmedabad, GIFT City & Surat)",
          region: "Ahmedabad SG Highway • GIFT City IFSC • Surat • Vadodara",
          title: "AI Automation & Voice Services in Gujarat",
          desc: "Gujarati, Hindi, and English voice qualification, WhatsApp B2B catalogs, and n8n ERP/fintech automation over +91-79 / +91-261 PRI trunks.",
          href: "/gujarat",
          icon: Factory,
          stats: "GIFT City • Ahmedabad • Surat",
        },
        {
          city: "Northeast India (Guwahati & Shillong)",
          region: "Assam • Meghalaya • Kaziranga • Siliguri Corridor",
          title: "AI Automation & Voice Services in Northeast India",
          desc: "24/7 Assamese, Bengali, Hindi, and English voice receptionists, WhatsApp resort/clinic booking automation, and regional logistics dispatch on +91-361 SIP lines.",
          href: "/northeast-india",
          icon: MapPin,
          stats: "Guwahati • Shillong Hub",
        },
        {
          city: "Pan-India",
          region: "National Carrier Grid (Tata Tele, Airtel & Jio PRI)",
          title: "Enterprise AI Telephony Across India",
          desc: "Carrier-grade SIP trunking, TRAI DLT 140/160 compliance, and high-concurrency conversational voice agents across all 28 states.",
          href: "/india",
          icon: Globe,
          stats: "Pan-India Carrier Grid",
        },
        {
          city: "Chandigarh",
          region: "Tricity (Mohali, Panchkula & New Chandigarh)",
          title: "AI Voice Agents for NRI Real Estate & Immigration",
          desc: "Trilingual English, Hindi, and Punjabi voice agents handling 24/7 NRI luxury property management, visa intake, and private surgical clinic triage.",
          href: "/chandigarh",
          icon: Landmark,
          stats: "Tricity • NRI Diaspora Hub",
        },
        {
          city: "Jaipur",
          region: "Rajasthan (C-Scheme, Sitapura & Kukas)",
          title: "AI Voice Agents for Heritage Hospitality & Exports",
          desc: "Sub-435ms voice qualification for palace resorts, destination wedding bookings, and Sitapura gemstone export inquiries with dual-dialect modeling.",
          href: "/jaipur",
          icon: Crown,
          stats: "Hospitality & Gemstone Exports",
        },
        {
          city: "Lucknow",
          region: "Uttar Pradesh (Gomti Nagar & Shaheed Path)",
          title: "AI Voice Agents for Real Estate & Healthcare",
          desc: "Courteous Hindustani and English voice telephony for Gomti Nagar luxury real estate developers, super-specialty hospitals, and legal consultancies.",
          href: "/lucknow",
          icon: Building,
          stats: "Gomti Nagar Corridor",
        },
        {
          city: "Mumbai",
          region: "Maharashtra (BKC, South Mumbai & Bandra)",
          title: "AI Voice Agents for Real Estate & Healthcare",
          desc: "24/7 confidential patient triage, aesthetic treatment qualification, and direct calendar booking for top surgical and dental clinics.",
          href: "/mumbai",
          icon: Building2,
          stats: "BKC • Bandra • Clinics",
        },
        {
          city: "Bengaluru",
          region: "Karnataka (Koramangala, Indiranagar & Whitefield)",
          title: "AI Voice Agents for D2C, SaaS & Fintech",
          desc: "COD order verification, SaaS demo scheduling, and KYC voice automation for India's technology capital.",
          href: "/bengaluru",
          icon: Cpu,
          stats: "D2C COD & SaaS Hub",
        },
        {
          city: "Hyderabad",
          region: "Telangana (HITEC City & Gachibowli)",
          title: "AI Voice Agents for IT & Pharma",
          desc: "Enterprise voice orchestration for clinical trial patient intake, pharmaceutical supply chains, and IT service desk dispatch.",
          href: "/hyderabad",
          icon: Database,
          stats: "HITEC City Corridor",
        },
        {
          city: "Chennai",
          region: "Tamil Nadu (OMR Tech Corridor & Guindy)",
          title: "AI Voice Agents for IT & Automotive",
          desc: "Autonomous dealer test-drive coordination, parts supply hotline, and multi-tier IT support automation in Tamil and English.",
          href: "/chennai",
          icon: Car,
          stats: "OMR Tech Corridor",
        },
        {
          city: "Pune",
          region: "Maharashtra (Hinjewadi IT Hub & Chakan)",
          title: "AI Voice Agents for IT & Manufacturing",
          desc: "Automated factory vendor logistics, tier-1 industrial supply routing, and IT offshore engineering service desks with low latency.",
          href: "/pune",
          icon: Factory,
          stats: "Hinjewadi IT Hub",
        },
      ],
    },
    {
      name: "Middle East",
      badge: "GCC Financial Hub • Multilingual Arabic & English",
      description:
        "Sub-500ms voice parity, private family office call triage, and 3D WebGL portals for prime real estate brokerages and off-plan developers.",
      locations: [
        {
          city: "Dubai & Abu Dhabi",
          region: "United Arab Emirates (DIFC, Downtown & Palm Jumeirah)",
          title: "Luxury Real Estate AI Voice Agents & 3D WebGL",
          desc: "Tailored for prime brokerage firms, off-plan developers, and private family offices. Multilingual qualification with sub-500ms voice parity.",
          href: "/dubai",
          icon: Building2,
          stats: "Live Flagship: acpdubai.com",
        },
      ],
    },
    {
      name: "United States",
      badge: "Nationwide Infrastructure • TCPA & STIR/SHAKEN Certified",
      description:
        "Carrier-grade low-latency telephony and high-concurrency voice agents powering enterprise operations across major US metropolises.",
      locations: [
        {
          city: "United States",
          region: "Pan-USA Enterprise Telephony Network",
          title: "Enterprise AI Voice Agents Across America",
          desc: "Nationwide carrier-grade SIP trunking, TCPA/STIR/SHAKEN certified telephony, and high-concurrency voice agents across 10 major US metropolitan areas.",
          href: "/us",
          icon: Flag,
          stats: "10 Major Cities",
        },
        {
          city: "New York City",
          region: "New York (Manhattan, Midtown & Wall Street)",
          title: "AI Voice Agents in NYC",
          desc: "High-frequency voice intake for Wall Street wealth advisory, Manhattan luxury brokerage speed-to-lead, and legal practice client intake.",
          href: "/new-york",
          icon: Landmark,
          stats: "Manhattan • Wall Street",
        },
        {
          city: "Miami",
          region: "Florida (Brickell, South Beach & Coral Gables)",
          title: "AI Voice Agents in Miami & South Florida",
          desc: "Native bilingual Spanish and English voice agents converting Latin American real estate investors, luxury hospitality, and medical inquiries.",
          href: "/miami",
          icon: Sun,
          stats: "Bilingual Spanish/English",
        },
        {
          city: "Los Angeles",
          region: "California (Beverly Hills & Silicon Beach)",
          title: "AI Automation & Voice Services in LA",
          desc: "Specialized workflow automation and AI voice infrastructure for entertainment production, Silicon Beach SaaS, and premier California real estate firms.",
          href: "/los-angeles",
          icon: Film,
          stats: "Beverly Hills • Silicon Beach",
        },
        {
          city: "Texas (Austin, Dallas & Houston)",
          region: "Austin Tech • DFW Real Estate • Houston Energy",
          title: "AI Automation & Voice Services in Texas",
          desc: "STIR/SHAKEN A-level voice systems, HIPAA-ready clinical automation, and n8n CRM routing across +1-512, +1-214, and +1-713 interconnects.",
          href: "/texas",
          icon: Flag,
          stats: "Austin • Dallas • Houston",
        },
      ],
    },
    {
      name: "United Kingdom",
      badge: "British Telecom Network • FCA & Ofcom Certified",
      description:
        "Autonomous inbound qualification and calendar booking with localized British accent modeling and virtual 020 London DIDs.",
      locations: [
        {
          city: "United Kingdom",
          region: "National UK Coverage (England & Scotland)",
          title: "Enterprise AI Voice Agents Across the UK",
          desc: "FCA-compliant, Ofcom-registered autonomous telephony deployed across England and Scotland with multi-accent British vocal modeling and instant CRM sync.",
          href: "/uk",
          icon: Crown,
          stats: "London + 5 Cities",
        },
        {
          city: "London",
          region: "Greater London (Mayfair, Canary Wharf & City)",
          title: "AI Voice Agents in London",
          desc: "Sub-45s qualification for Canary Wharf financial institutions, Mayfair private wealth desks, and prime central London residential developments.",
          href: "/london",
          icon: Building,
          stats: "Mayfair • Canary Wharf",
        },
      ],
    },
    {
      name: "Europe",
      badge: "European Union & Switzerland • EU AI Act & GDPR Art. 22",
      description:
        "Strict Frankfurt eu-central-1 and Paris sovereign VPC hosting across France, Netherlands, Germany, and Switzerland.",
      locations: [
        {
          city: "Europe & EU Hub",
          region: "Pan-European Sovereign Network",
          title: "AI Automation & Voice Services in Europe",
          desc: "GDPR Article 22 and EU AI Act Art. 50 compliant automation workflows and voice agents across 8 European languages.",
          href: "/europe",
          icon: Globe,
          stats: "EU Sovereign VPC",
        },
        {
          city: "Paris & France",
          region: "Paris La Défense • Lyon • France (EN & FR)",
          title: "AI Automation & Voice Services in Paris & France",
          desc: "CNIL & ARCEP compliant bilingual French/English voice systems and sovereign n8n automation over +33-1 SIP trunks.",
          href: "/paris",
          icon: Landmark,
          stats: "+33 1 Paris • France",
        },
        {
          city: "France (National Hub)",
          region: "France • Lyon • Marseille • Lille",
          title: "AI Automation & Voice Services in France",
          desc: "Nationwide French and bilingual enterprise AI workflows, ARCEP SIP compliance, and CRM qualification over +33 interconnects.",
          href: "/france",
          icon: Flag,
          stats: "ARCEP +33 National Grid",
        },
        {
          city: "Agents Vocaux IA (FR)",
          region: "Interface Francophone Officielle",
          title: "Agents Vocaux IA & Automatisation en France",
          desc: "Architecture vocale souveraine, automatisation n8n et CRM hébergée en Europe, intégralement rédigée pour les dirigeants francophones.",
          href: "/fr/agent-vocal-ia",
          icon: PhoneCall,
          stats: "Portail Francophone Native",
        },
        {
          city: "Netherlands",
          region: "Amsterdam Zuidas • Rotterdam • Eindhoven",
          title: "AI Automation & Voice Services in the Netherlands",
          desc: "Native Dutch (Nederlands) & English voice systems, Rotterdam logistics workflows, and Autoriteit Persoonsgegevens GDPR hosting on +31 DIDs.",
          href: "/netherlands",
          icon: Building2,
          stats: "Amsterdam • Rotterdam (+31)",
        },
        {
          city: "Germany (DACH)",
          region: "Berlin • Munich • Frankfurt (eu-central-1)",
          title: "AI Automation & Voice Services in Germany",
          desc: "BDSG-strict & UWG § 7 consent-first German/English automation pipelines and Mittelstand/SaaS voice telephony on +49 trunks.",
          href: "/germany",
          icon: ShieldCheck,
          stats: "Berlin • Munich • Frankfurt (+49)",
        },
      ],
    },
  ];

  const marketTabs = [
    { id: "All", label: "All Regions", count: 29 },
    { id: "India", label: "India", count: 15 },
    { id: "Middle East", label: "Middle East", count: 1 },
    { id: "United States", label: "United States", count: 5 },
    { id: "United Kingdom", label: "United Kingdom", count: 2 },
    { id: "Europe", label: "Europe", count: 6 },
  ];

  const filteredSections =
    activeMarket === "All"
      ? sections
      : sections.filter((s) => s.name === activeMarket);

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#181614] selection:bg-[#B88746]/20 selection:text-[#181614]">
      <Header onOpenBooking={() => setBookingOpen(true)} />

      {/* Hero Section */}
      <section className="pt-36 sm:pt-44 pb-14 max-w-6xl mx-auto px-5 sm:px-6">
        <div className="max-w-4xl">
          {/* Location Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DDD1] text-[11px] font-mono tracking-widest text-[#B88746] mb-6 shadow-xs">
            <Globe className="size-3.5 text-[#B88746]" />
            <span className="font-semibold text-[#181614]">GLOBAL DEPLOYMENT NETWORK</span>
          </div>

          {/* Hero Heading */}
          <h1 className="font-['Instrument_Serif'] text-5xl sm:text-7xl md:text-8xl text-[#181614] leading-[0.95] mb-6">
            AI Automation &amp; Voice Deployment Hubs.
          </h1>

          {/* Subtext Highlight */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#B88746]/10 border border-[#B88746]/25 text-[#B88746] font-mono text-xs sm:text-sm font-semibold mb-6">
            <Radio className="size-3.5 animate-pulse text-[#B88746]" />
            <span>29 Canonical Hubs. India, UK, US, UAE &amp; Europe.</span>
          </div>

          <p className="text-base sm:text-lg text-[#55514B] font-['Plus_Jakarta_Sans'] leading-relaxed max-w-2xl mb-8">
            DestiX AI builds n8n workflow automation, sub-500ms voice telephony, WhatsApp Cloud API systems, and bespoke Next.js platforms tuned to local telecom compliance, regional languages, and private cloud residency.
          </p>

          {/* Key Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 pb-2 border-t border-[#E2DDD1]">
            <div>
              <div className="text-2xl sm:text-3xl font-['Instrument_Serif'] text-[#181614]">
                29 Hubs
              </div>
              <div className="text-[11px] font-mono text-[#55514B] uppercase tracking-wider mt-0.5">
                Canonical Deployment Index
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-['Instrument_Serif'] text-[#181614]">
                5 Regions
              </div>
              <div className="text-[11px] font-mono text-[#55514B] uppercase tracking-wider mt-0.5">
                IN • UAE • US • UK • EU
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-['Instrument_Serif'] text-[#B88746]">
                &lt; 500ms
              </div>
              <div className="text-[11px] font-mono text-[#55514B] uppercase tracking-wider mt-0.5">
                Voice Roundtrip
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-['Instrument_Serif'] text-[#181614]">
                100% Inbound
              </div>
              <div className="text-[11px] font-mono text-[#55514B] uppercase tracking-wider mt-0.5">
                Zero Missed Calls
              </div>
            </div>
          </div>
        </div>

        {/* Region Filter Bar */}
        <div className="mt-12 flex flex-wrap items-center gap-2 pt-6 border-t border-[#E2DDD1]">
          {marketTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveMarket(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold font-mono transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                activeMarket === tab.id
                  ? "bg-[#181614] text-[#F6F4EE] shadow-sm"
                  : "bg-white text-[#55514B] hover:text-[#181614] border border-[#E2DDD1] hover:border-[#B88746]/40"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                  activeMarket === tab.id
                    ? "bg-[#B88746] text-[#181614] font-bold"
                    : "bg-[#F6F4EE] text-[#888277]"
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Locations Sections */}
      <section className="pb-24 max-w-6xl mx-auto px-5 sm:px-6">
        <div className="space-y-20">
          {filteredSections.map((section) => (
            <div
              key={section.name}
              id={section.name.toLowerCase().replace(/\s+/g, "-")}
              className="scroll-mt-32"
            >
              {/* Section Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-5 mb-8 border-b border-[#E2DDD1]">
                <div>
                  <div className="flex items-center gap-3 mb-1.5">
                    <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614]">
                      {section.name}
                    </h2>
                    <span className="text-[11px] font-mono text-[#B88746] bg-[#B88746]/10 border border-[#B88746]/20 px-2.5 py-0.5 rounded-full font-semibold">
                      {section.locations.length} {section.locations.length === 1 ? "Hub" : "Hubs"}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#55514B] font-['Plus_Jakarta_Sans'] max-w-xl">
                    {section.description}
                  </p>
                </div>
                <div className="text-[11px] font-mono text-[#888277] uppercase tracking-wider shrink-0 bg-white px-3 py-1 rounded-full border border-[#E2DDD1]">
                  {section.badge}
                </div>
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
                {section.locations.map((loc) => (
                  <Link
                    key={loc.city + loc.href}
                    href={loc.href}
                    className="group p-7 sm:p-8 rounded-3xl bg-white border border-[#E2DDD1] shadow-xs hover:shadow-xl hover:border-[#B88746]/50 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      {/* Card Header: Icon & Stats */}
                      <div className="flex items-center justify-between mb-5">
                        <div className="size-12 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD1] flex items-center justify-center text-[#B88746] group-hover:scale-105 group-hover:bg-[#B88746] group-hover:text-white transition-all duration-300 shadow-xs">
                          <loc.icon className="size-5" />
                        </div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#B88746] bg-[#B88746]/10 px-2.5 py-1 rounded-full font-semibold border border-[#B88746]/20">
                          {loc.stats}
                        </span>
                      </div>

                      {/* Region Label */}
                      <div className="flex items-center gap-1.5 text-xs text-[#55514B] mb-2 font-mono">
                        <MapPin className="size-3 text-[#B88746] shrink-0" />
                        <span className="truncate">{loc.region}</span>
                      </div>

                      {/* City Name */}
                      <h3 className="font-['Instrument_Serif'] text-2xl sm:text-3xl text-[#181614] mb-1.5 group-hover:text-[#B88746] transition-colors leading-tight">
                        {loc.city}
                      </h3>

                      {/* Card Subtitle */}
                      <p className="text-[11px] font-mono uppercase font-semibold text-[#B88746] tracking-wider mb-3 leading-snug">
                        {loc.title}
                      </p>

                      {/* Description */}
                      <p className="text-xs sm:text-sm text-[#55514B] leading-relaxed mb-6 font-['Plus_Jakarta_Sans']">
                        {loc.desc}
                      </p>
                    </div>

                    {/* Card Footer Link */}
                    <div className="pt-4 border-t border-[#E2DDD1]/70 flex items-center justify-between text-xs font-semibold text-[#181614] group-hover:text-[#B88746] transition-colors">
                      <span>View Regional Blueprint</span>
                      <ArrowUpRight className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Every Location: Automation + AI Web + Voice Matrix */}
      <section className="py-16 bg-[#F6F4EE] border-t border-[#E2DDD1]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-[#B88746] font-semibold">
                Every Location • Three Service Layers
              </span>
              <h2 className="font-['Instrument_Serif'] text-3xl sm:text-5xl text-[#181614] mt-1">
                Dedicated AI Automation &amp; AI Web Hubs Across All Territories
              </h2>
            </div>
            <Link href="/services" className="text-xs font-mono text-[#B88746] hover:underline">
              Explore Full Services Catalog (/services) &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            {Object.entries(CANONICAL_LOCATIONS_REGISTRY)
              .filter(([k]) => k !== "fr/agent-vocal-ia")
              .map(([k, loc]) => (
                <div key={k} className="p-4 rounded-2xl bg-white border border-[#E2DDD1] flex flex-col justify-between gap-3">
                  <div>
                    <div className="font-semibold text-sm text-[#181614]">{loc.locationName}</div>
                    <div className="font-mono text-[11px] text-[#888277]">{loc.country} &bull; {loc.didCode}</div>
                  </div>
                  <div className="flex flex-wrap gap-2 font-mono text-[11px]">
                    <Link href={getLocationAutomationPath(k)} className="px-2.5 py-1 rounded-lg bg-[#F6F4EE] border border-[#E2DDD1] hover:border-[#B88746] text-[#181614]">
                      AI Automation
                    </Link>
                    <Link href={getLocationWebPath(k)} className="px-2.5 py-1 rounded-lg bg-[#F6F4EE] border border-[#E2DDD1] hover:border-[#B88746] text-[#181614]">
                      AI Web Agency
                    </Link>
                    <Link href={loc.slug} className="px-2.5 py-1 rounded-lg bg-[#181614] text-[#F6EFE2] hover:bg-[#B88746]">
                      Overview &amp; Voice
                    </Link>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* Micro-Area Corridors & Industry Voice Deployments */}
      <section className="py-16 bg-white border-t border-[#E2DDD1]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 space-y-12">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#B88746] font-semibold">
                  Micro-Corridor Coverage
                </span>
                <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614] mt-1">
                  Delhi NCR Commercial Corridor Desks
                </h2>
              </div>
              <Link href="/areas" className="text-xs font-mono text-[#B88746] hover:underline">
                View All Micro-Areas Directory &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
              {[
                { name: "Connaught Place (HQ)", href: "/areas/connaught-place", code: "Central Delhi" },
                { name: "Cyber City, Gurugram", href: "/areas/cyber-city-gurgaon", code: "Enterprise Corridor" },
                { name: "Golf Course Road, Gurugram", href: "/areas/golf-course-road", code: "Prime Real Estate" },
                { name: "Sector 62, Noida", href: "/areas/sector-62-noida", code: "IT & SaaS Belt" },
                { name: "Aerocity, New Delhi", href: "/areas/aerocity", code: "Hospitality & Advisory" },
                { name: "Greater Kailash, South Delhi", href: "/areas/greater-kailash", code: "Clinics & Luxury" },
              ].map((area) => (
                <Link
                  key={area.href}
                  href={area.href}
                  className="p-5 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD1] hover:border-[#B88746] transition-colors flex items-center justify-between"
                >
                  <div>
                    <div className="font-semibold text-[#181614]">{area.name}</div>
                    <div className="text-xs font-mono text-[#7D7871]">{area.code}</div>
                  </div>
                  <ArrowUpRight className="size-4 text-[#B88746]" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#B88746] font-semibold">
              Vertical Architecture Blueprints
            </span>
            <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#181614] mt-1 mb-6">
              Industry-Specific AI Voice &amp; Automation Systems
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
              {[
                { name: "Real Estate Voice AI", href: "/industries/real-estate/ai-voice-agents", tag: "RERA & Luxury" },
                { name: "Clinics & Healthcare AI", href: "/industries/clinics/ai-voice-agents", tag: "24/7 Intake" },
                { name: "D2C & E-Commerce AI", href: "/industries/ecommerce/ai-voice-agents", tag: "COD & Support" },
                { name: "Legal & Wealth Advisory", href: "/industries/legal-and-wealth/ai-voice-agents", tag: "Sovereign Triage" },
              ].map((ind) => (
                <Link
                  key={ind.href}
                  href={ind.href}
                  className="p-5 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD1] hover:border-[#B88746] transition-colors flex items-center justify-between"
                >
                  <div>
                    <div className="font-semibold text-[#181614]">{ind.name}</div>
                    <div className="text-xs font-mono text-[#7D7871]">{ind.tag}</div>
                  </div>
                  <ArrowUpRight className="size-4 text-[#B88746]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Global Coverage Dark Banner */}
      <section className="py-16 bg-[#181614] text-[#F6F4EE] border-y border-[#33302B]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#B88746] uppercase tracking-wider mb-2">
              <Radio className="size-3.5 animate-pulse text-[#00F5A0]" />
              <span>International SIP &amp; WebRTC Telephony</span>
            </div>
            <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-white">
              Deploying Across 29 Canonical Hubs &amp; 5 Regulatory Zones
            </h2>
            <p className="text-sm text-[#BDBAA8] mt-2 max-w-xl">
              We provision low-latency local numbers, carrier-grade SIP trunks, and multi-region telephony redundancy across India, the Middle East, the United States, the United Kingdom, and Europe.
            </p>
          </div>
          <button
            onClick={() => setBookingOpen(true)}
            className="px-8 py-4 rounded-full bg-[#B88746] hover:bg-[#D4A359] text-[#181614] font-semibold text-sm transition-all duration-300 shadow-lg whitespace-nowrap cursor-pointer"
          >
            Deploy in Your Territory
          </button>
        </div>
      </section>

      <FinalDeploymentFooter onOpenBooking={() => setBookingOpen(true)} />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
