import type { Metadata } from "next";
import { ALL_DYNAMIC_GUIDES } from "@/data/guides/catalog";

export const metadata: Metadata = {
  title: "85 Engineering Guides: Voice AI, WhatsApp API, n8n, SEO & AEO | DestiX AI",
  description:
    "85 authoritative technical specifications on sub-500ms voice AI latency, wholesale carrier pricing, TRAI DLT & US TCPA compliance, WhatsApp Cloud API, self-hosted n8n automation, and Princeton/IIT Delhi AEO frameworks.",
  alternates: {
    canonical: "https://ayush.company/guides",
  },
  openGraph: {
    title: "85 Engineering Guides: Voice AI, WhatsApp, Automation, SEO & AEO | DestiX AI",
    description:
      "Complete open systems library on autonomous telephony, wholesale carrier economics, WhatsApp APIs, workflow automation, and Generative Engine Optimization.",
    url: "https://ayush.company/guides",
    siteName: "DestiX AI",
    type: "website",
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const staticGuides = [
    { name: "Sub-500ms Voice Agent Latency Architecture", url: "https://ayush.company/guides/voice-agent-latency" },
    { name: "Answer Engine Optimization (AEO) & Generative Engine Optimization (GEO)", url: "https://ayush.company/guides/what-is-aeo-geo" },
    { name: "What an AI Voice Agent Really Costs in India (2026)", url: "https://ayush.company/guides/ai-voice-agent-cost-india" },
    { name: "What an AI Voice Agent Really Costs a US Business (2026)", url: "https://ayush.company/guides/ai-voice-agent-cost-usa" },
    { name: "TRAI DLT Regulations for AI Voice Calling in India", url: "https://ayush.company/guides/trai-dlt-rules-ai-calling" },
    { name: "DPDP Act 2023 & Voice AI: Consent, Recording & Compliance", url: "https://ayush.company/guides/dpdp-act-voice-ai" },
    { name: "AI Voice Agents for D2C E-Commerce: Slashing RTO & COD Confirmation", url: "https://ayush.company/guides/ai-voice-agents-d2c-ecommerce" },
    { name: "AI Voice Agents for Clinics & Healthcare: 24/7 Patient Scheduling", url: "https://ayush.company/guides/ai-voice-agents-clinics-healthcare" },
    { name: "AI Voice Agents for Real Estate Developers in India", url: "https://ayush.company/guides/ai-voice-agent-for-real-estate-developers-india" },
    { name: "Build vs. Buy Voice AI in 2026: In-House, SaaS Wrappers, or Sovereign Studio?", url: "https://ayush.company/guides/build-vs-buy-voice-ai" },
  ];

  const dynamicParts = ALL_DYNAMIC_GUIDES.map((g) => ({
    "@type": "TechArticle",
    "name": g.h1,
    "url": `https://ayush.company/guides/${g.slug}`,
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "CollectionPage",
                "@id": "https://ayush.company/guides#webpage",
                "url": "https://ayush.company/guides",
                "name": "DestiX AI Engineering Guides & Research (85 Specifications)",
                "description": "Comprehensive engineering specifications covering voice telephony, WhatsApp Cloud API, workflow automation, technical SEO, and AEO.",
                "publisher": {
                  "@type": "Organization",
                  "name": "DestiX AI",
                  "url": "https://ayush.company",
                  "founder": {
                    "@type": "Person",
                    "name": "Ayush Meena",
                    "sameAs": [
                      "https://www.linkedin.com/in/ayush-meena-065a89380/",
                      "https://github.com/ayushchatgpt",
                      "https://dev.to/ayushchatgpt",
                      "https://www.wikidata.org/wiki/Q142174891",
                    ],
                  },
                },
                "hasPart": [
                  ...staticGuides.map((s) => ({ "@type": "TechArticle", "name": s.name, "url": s.url })),
                  ...dynamicParts,
                ],
              },
              {
                "@type": "BreadcrumbList",
                "@id": "https://ayush.company/guides#breadcrumb",
                "itemListElement": [
                  { "@type": "ListItem", "position": 1, "name": "DestiX AI", "item": "https://ayush.company" },
                  { "@type": "ListItem", "position": 2, "name": "Guides", "item": "https://ayush.company/guides" },
                ],
              },
            ],
          }),
        }}
      />
      {children}
    </>
  );
}
