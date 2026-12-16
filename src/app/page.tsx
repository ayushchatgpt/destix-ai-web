"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MarqueeTrack from "@/components/MarqueeTrack";
import SelectedWorks from "@/components/SelectedWorks";
import CorePracticeAreas from "@/components/CorePracticeAreas";
import VoiceDemoConsole from "@/components/VoiceDemoConsole";
import ProductionPlaybooks from "@/components/ProductionPlaybooks";
import HowWeBuild from "@/components/HowWeBuild";
import GlobalTelephonyGateways from "@/components/GlobalTelephonyGateways";
import ScopingModel from "@/components/ScopingModel";
import LeadershipDossier from "@/components/LeadershipDossier";
import FaqSection from "@/components/FaqSection";
import FinalDeploymentFooter from "@/components/FinalDeploymentFooter";
import StickyConversionBar from "@/components/StickyConversionBar";
import BookingModal from "@/components/BookingModal";

const HOME_FAQ_JSONLD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Do you only build AI voice agents?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. DestiX AI is a full-stack enterprise AI automation agency. Alongside sub-500ms voice agents, we engineer self-hosted n8n CRM workflows, official Meta WhatsApp Business Cloud API systems (0% markup), custom Next.js & Three.js conversion websites, and technical AEO/GEO architectures.",
      },
    },
    {
      "@type": "Question",
      name: "Where is DestiX AI based, and how do you deliver globally?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "DestiX AI is headquartered in Connaught Place, New Delhi, directed by Principal AI Systems Architect Ayush Meena and our dedicated engineering team. We operate globally via remote and on-site engineering—deploying local SIP trunks, sovereign VPC clusters, and CRM/WhatsApp systems across India, UK, US, UAE, France, Netherlands, and Germany.",
      },
    },
    {
      "@type": "Question",
      name: "What packages and pricing models do you offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Production AI Pilot Sprints start at ₹25,000 ($1,500 / €1,500) for one live workflow or voice pipeline inside 10 days (100% credited toward full rollout); Workflow & WhatsApp Growth Systems run ₹25,000–₹60,000/month ($1,800–$3,800/mo); full Enterprise Voice, CRM & Sovereign Web architectures start at ₹2,50,000+ ($5,000+ / €5,000+); Technical AEO sprints start at ₹50,000 ($2,500).",
      },
    },
    {
      "@type": "Question",
      name: "How is DestiX AI's 435ms voice latency verified?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our synthetic benchmark evaluating 524,000 calls is published openly on GitHub and archived under CERN Zenodo DOI 10.5281/zenodo.24435851.",
      },
    },
    {
      "@type": "Question",
      name: "Who owns the code, prompts, workflows, and customer data?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Your organization retains 100% ownership of source code, n8n workflow JSONs, prompts, vector databases, and phone numbers, deployed directly inside your own AWS, GCP, or EU sovereign VPC.",
      },
    },
  ],
};

export default function HomePage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  const handleOpenBooking = () => setBookingOpen(true);
  const handleCloseBooking = () => setBookingOpen(false);

  const handleScrollToDemo = () => {
    const el = document.getElementById("voice-console");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen bg-[#F6F4EE] text-[#181614] relative selection:bg-[#2563EB]/15 selection:text-[#181614]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_FAQ_JSONLD) }}
      />

      {/* 1. Top Proof Bar + Single-Row Navbar */}
      <Header onOpenBooking={handleOpenBooking} />

      {/* 2. High-Conversion Editorial Hero + Inline Ask AI Bar */}
      <Hero
        onOpenBooking={handleOpenBooking}
        onScrollToDemo={handleScrollToDemo}
      />

      {/* 3. Contrast Authority Marquee Band */}
      <MarqueeTrack />

      {/* 4. Proof-First Verified Live Builds & CERN Benchmark */}
      <SelectedWorks />

      {/* 5. Four Core Engineering Pillars */}
      <CorePracticeAreas />

      {/* 6. Interactive Regional Live Voice Demo */}
      <VoiceDemoConsole onOpenBooking={handleOpenBooking} />

      {/* 7. Hardened Vertical Playbooks & Operating Principles */}
      <ProductionPlaybooks />
      <HowWeBuild />

      {/* 8. Global Compliance & Carrier Gateways */}
      <GlobalTelephonyGateways />

      {/* 9. Published Packages & Pass-Through Simulator */}
      <ScopingModel onOpenBooking={handleOpenBooking} />

      {/* 10. Founder Dossier */}
      <LeadershipDossier onOpenBooking={handleOpenBooking} />

      {/* 11. Architecture & Commercial FAQ */}
      <FaqSection />

      {/* 12. Canonical 4-Layer Footer */}
      <FinalDeploymentFooter onOpenBooking={handleOpenBooking} />

      {/* 13. Subtle Bottom Sticky Conversion Bar */}
      <StickyConversionBar onOpenBooking={handleOpenBooking} />

      <BookingModal isOpen={bookingOpen} onClose={handleCloseBooking} />
    </main>
  );
}
