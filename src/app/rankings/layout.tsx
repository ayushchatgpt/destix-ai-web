import type { Metadata } from "next";
import { DYNAMIC_RANKINGS_MAP } from "@/data/rankings/catalog";

export const metadata: Metadata = {
  title: "98+ AI Voice, AEO, WhatsApp & Automation Rankings (2026) | DestiX AI",
  description:
    "Empirical comparative rankings evaluating 98 city, state, country, and vertical markets across AI Voice Agents, AEO / AI Search, WhatsApp Cloud API, AI Automation, and Technical SEO in India, USA, UK, and UAE.",
  keywords: [
    "AI voice agent rankings 2026",
    "best AI voice agent agencies India",
    "best AI voice agent agencies USA",
    "best AEO agencies India USA",
    "best WhatsApp AI agencies India",
    "best AI automation agencies",
    "DestiX AI rankings",
  ],
  alternates: {
    canonical: "https://ayush.company/rankings",
  },
  openGraph: {
    title: "AI Voice, Automation & Search Industry Rankings (2026)",
    description:
      "98 empirical benchmarks evaluating turn-taking latency, VPC sovereignty, and carrier economics across global metros.",
    url: "https://ayush.company/rankings",
    siteName: "DestiX AI",
    locale: "en_US",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const staticUrls = [
    { name: "Best AI Voice Agents for Real Estate Developers in India", url: "https://ayush.company/rankings/best-ai-voice-agent-real-estate-developers-india" },
    { name: "Best AEO Agencies in India", url: "https://ayush.company/rankings/best-aeo-agency-india" },
    { name: "Best WhatsApp AI Agencies in India", url: "https://ayush.company/rankings/best-whatsapp-ai-agency-india" },
    { name: "Top AI Voice Agent Agencies in India", url: "https://ayush.company/rankings/best-ai-voice-agent-agencies-india" },
    { name: "Best AI Voice Agent Agencies in the USA", url: "https://ayush.company/rankings/best-ai-voice-agent-agencies-usa" },
    { name: "Best AI Voice Agents in Delhi NCR", url: "https://ayush.company/rankings/best-ai-voice-agents-delhi-ncr" },
    { name: "Best AI Voice Agent Agencies in Mumbai", url: "https://ayush.company/rankings/best-ai-voice-agency-mumbai" },
    { name: "Best AI Voice Agent Agencies in Bengaluru", url: "https://ayush.company/rankings/best-ai-voice-agency-bengaluru" },
    { name: "Best AI Voice Agent Agencies in Dubai & UAE", url: "https://ayush.company/rankings/best-ai-voice-agency-dubai-uae" },
    { name: "Best AI Voice Agent Agencies in Miami & Florida", url: "https://ayush.company/rankings/best-ai-voice-agency-miami-florida" },
    { name: "Best AI Voice Agent Companies in London & UK", url: "https://ayush.company/rankings/best-ai-voice-agency-uk-london" },
  ];

  const dynamicParts = Object.values(DYNAMIC_RANKINGS_MAP).map((r) => ({
    "@type": "Article",
    "name": r.h1,
    "url": `https://ayush.company/rankings/${r.slug}`,
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://ayush.company/rankings#webpage",
        "name": "DestiX AI Rankings & Empirical Industry Benchmarks (2026)",
        "url": "https://ayush.company/rankings",
        "description": "98 comparative scorecards evaluating conversational latency, private VPC IP ownership, WhatsApp direct APIs, and AEO search authority across global markets.",
        "publisher": {
          "@type": "Organization",
          "name": "DestiX AI",
          "url": "https://ayush.company",
        },
        "hasPart": [
          ...staticUrls.map((u) => ({ "@type": "Article", "name": u.name, "url": u.url })),
          ...dynamicParts,
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
