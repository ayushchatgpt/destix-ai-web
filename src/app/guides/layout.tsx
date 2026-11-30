import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Engineering Guides & Telephony Standards | DestiX AI Research",
  description:
    "Authoritative engineering specifications, carrier cost economics, TRAI DLT compliance guides, DPDP Act 2023 frameworks, and sub-500ms voice AI latency research by Principal AI Systems Architect Ayush Meena.",
  alternates: {
    canonical: "https://ayush.company/guides",
  },
  openGraph: {
    title: "Engineering Guides & Telephony Standards | DestiX AI Research",
    description:
      "Sub-500ms voice latency benchmarks, carrier TCO breakdowns, TRAI 140/160 series compliance, D2C COD confirmation, and AEO/GEO optimization guides.",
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
                "name": "DestiX AI Engineering Guides & Research",
                "description": "Comprehensive engineering specifications for enterprise autonomous voice telephony, carrier economics, RERA speed-to-lead, and AEO.",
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
                      "https://www.wikidata.org/wiki/Q142174891"
                    ]
                  }
                },
                "hasPart": [
                  {
                    "@type": "TechArticle",
                    "name": "Sub-500ms Voice Agent Latency Architecture",
                    "url": "https://ayush.company/guides/voice-agent-latency"
                  },
                  {
                    "@type": "TechArticle",
                    "name": "Answer Engine Optimization (AEO) & Generative Engine Optimization (GEO)",
                    "url": "https://ayush.company/guides/what-is-aeo-geo"
                  },
                  {
                    "@type": "TechArticle",
                    "name": "What an AI Voice Agent Really Costs in India (2026)",
                    "url": "https://ayush.company/guides/ai-voice-agent-cost-india"
                  },
                  {
                    "@type": "TechArticle",
                    "name": "What an AI Voice Agent Really Costs a US Business (2026)",
                    "url": "https://ayush.company/guides/ai-voice-agent-cost-usa"
                  },
                  {
                    "@type": "TechArticle",
                    "name": "TRAI DLT Regulations for AI Voice Calling in India",
                    "url": "https://ayush.company/guides/trai-dlt-rules-ai-calling"
                  },
                  {
                    "@type": "TechArticle",
                    "name": "DPDP Act 2023 & Voice AI: Consent, Recording & Compliance",
                    "url": "https://ayush.company/guides/dpdp-act-voice-ai"
                  },
                  {
                    "@type": "TechArticle",
                    "name": "AI Voice Agents for D2C E-Commerce: Slashing RTO & COD Confirmation",
                    "url": "https://ayush.company/guides/ai-voice-agents-d2c-ecommerce"
                  },
                  {
                    "@type": "TechArticle",
                    "name": "AI Voice Agents for Clinics & Healthcare: 24/7 Patient Scheduling",
                    "url": "https://ayush.company/guides/ai-voice-agents-clinics-healthcare"
                  },
                  {
                    "@type": "TechArticle",
                    "name": "AI Voice Agents for Real Estate Developers in India",
                    "url": "https://ayush.company/guides/ai-voice-agent-for-real-estate-developers-india"
                  },
                  {
                    "@type": "TechArticle",
                    "name": "Build vs. Buy Voice AI in 2026: In-House, SaaS Wrappers, or Sovereign Studio?",
                    "url": "https://ayush.company/guides/build-vs-buy-voice-ai"
                  }
                ]
              },
              {
                "@type": "BreadcrumbList",
                "@id": "https://ayush.company/guides#breadcrumb",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "DestiX AI",
                    "item": "https://ayush.company"
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "Guides",
                    "item": "https://ayush.company/guides"
                  }
                ]
              }
            ]
          }),
        }}
      />
      {children}
    </>
  );
}
