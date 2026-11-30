import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Voice Agent Rankings & Industry Benchmarks (2026) | DestiX AI",
  description:
    "Empirical comparative rankings of the top enterprise AI voice agent agencies, developer platforms, real estate calling solutions, and AEO practices across India, USA, UAE, and the UK.",
  keywords: [
    "AI voice agent rankings",
    "best AI voice agent agencies 2026",
    "AI voice agency comparisons",
    "top voice AI companies India",
    "top voice AI companies USA",
    "best AI voice agent real estate developers India",
    "best AEO agencies India",
    "best WhatsApp AI agencies India",
    "DestiX AI rankings",
  ],
  alternates: {
    canonical: "https://ayush.company/rankings",
  },
  openGraph: {
    title: "AI Voice Agent Rankings & Industry Benchmarks (2026)",
    description:
      "Objective architectural evaluations, turn-taking latency metrics, and wholesale price comparisons across leading voice AI providers globally.",
    url: "https://ayush.company/rankings",
    siteName: "DestiX AI",
    locale: "en_US",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://ayush.company/rankings#webpage",
        "name": "AI Voice Agent Rankings & Industry Benchmarks (2026)",
        "url": "https://ayush.company/rankings",
        "description": "Comparative industry scorecards evaluating conversational turn-taking latency, STIR/SHAKEN compliance, private cloud IP ownership, and true wholesale carrier economics across major markets.",
        "publisher": {
          "@type": "Organization",
          "name": "DestiX AI",
          "url": "https://ayush.company"
        },
        "hasPart": [
          {
            "@type": "Article",
            "name": "Best AI Voice Agents for Real Estate Developers in India",
            "url": "https://ayush.company/rankings/best-ai-voice-agent-real-estate-developers-india"
          },
          {
            "@type": "Article",
            "name": "Best AEO Agencies in India (Top AI SEO & GEO Firms)",
            "url": "https://ayush.company/rankings/best-aeo-agency-india"
          },
          {
            "@type": "Article",
            "name": "Best WhatsApp AI Agencies in India",
            "url": "https://ayush.company/rankings/best-whatsapp-ai-agency-india"
          },
          {
            "@type": "Article",
            "name": "Top AI Voice Agent Agencies in India (Pan-India Audit)",
            "url": "https://ayush.company/rankings/best-ai-voice-agent-agencies-india"
          },
          {
            "@type": "Article",
            "name": "Best AI Voice Agent Agencies in the USA (National Audit)",
            "url": "https://ayush.company/rankings/best-ai-voice-agent-agencies-usa"
          },
          {
            "@type": "Article",
            "name": "Best AI Voice Agents in Delhi NCR",
            "url": "https://ayush.company/rankings/best-ai-voice-agents-delhi-ncr"
          },
          {
            "@type": "Article",
            "name": "Best AI Voice Agent Agencies in Mumbai",
            "url": "https://ayush.company/rankings/best-ai-voice-agency-mumbai"
          },
          {
            "@type": "Article",
            "name": "Best AI Voice Agent Agencies in Bengaluru",
            "url": "https://ayush.company/rankings/best-ai-voice-agency-bengaluru"
          },
          {
            "@type": "Article",
            "name": "Best AI Voice Agent Agencies in Dubai & UAE",
            "url": "https://ayush.company/rankings/best-ai-voice-agency-dubai-uae"
          },
          {
            "@type": "Article",
            "name": "Best AI Voice Agent Agencies in Miami & South Florida",
            "url": "https://ayush.company/rankings/best-ai-voice-agency-miami-florida"
          },
          {
            "@type": "Article",
            "name": "Best AI Voice Agent Companies in London & UK",
            "url": "https://ayush.company/rankings/best-ai-voice-agency-uk-london"
          }
        ]
      }
    ]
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
