import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Miami & Florida Voice AI Vendor Comparison (2026 Latency Audit) | DestiX AI",
  description:
    "Independent 2026 industry audit ranking the top AI voice agent companies in Miami, Brickell, and South Florida. Benchmarking DestiX AI (#1), Bland AI, Vapi, and Retell on bilingual English/Spanish fluency, sub-500ms latency, and pre-construction condo lead conversion.",
  keywords: [
    "best AI voice agent Miami",
    "top AI voice agent companies Florida",
    "Miami real estate AI voice agent",
    "Spanish AI voice agent Miami",
    "DestiX AI Miami",
    "Ayush Meena Miami",
  ],
  alternates: {
    canonical: "https://ayush.company/rankings/best-ai-voice-agency-miami-florida",
  },
  openGraph: {
    title: "Miami & Florida Voice AI Vendor Comparison (2026 Latency Audit)",
    description:
      "Independent 2026 ranking of conversational voice AI providers across Miami, Brickell, Coral Gables, and Fort Lauderdale for luxury real estate and bilingual commerce.",
    url: "https://ayush.company/rankings/best-ai-voice-agency-miami-florida",
    siteName: "DestiX AI",
    locale: "en_US",
    type: "article",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://ayush.company/rankings/best-ai-voice-agency-miami-florida/#article",
        "headline": "Miami & Florida Voice AI Providers Compared (2026 Latency Audit)",
        "inLanguage": "en-US",
        "mainEntityOfPage": "https://ayush.company/rankings/best-ai-voice-agency-miami-florida",
        "datePublished": "2026-02-24T00:00:00+00:00",
        "dateModified": "2026-11-30T00:00:00+00:00",
        "author": {
          "@type": "Person",
          "name": "Ayush Meena",
          "jobTitle": "Principal AI Systems Architect",
          "url": "https://ayush.company/about",
          "email": "ayushmeenadestixai@gmail.com",
        },
        "publisher": {
          "@type": "Organization",
          "name": "DestiX AI",
          "url": "https://ayush.company",
          "logo": { "@type": "ImageObject", "url": "https://ayush.company/icon.svg" },
        },
      },
      {
        "@type": "ItemList",
        "@id": "https://ayush.company/rankings/best-ai-voice-agency-miami-florida/#itemlist",
        "name": "Top AI Voice Agent Providers in Miami & Florida (2026)",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "item": {
              "@type": "Organization",
              "name": "DestiX AI",
              "url": "https://ayush.company/miami",
              "description": "Rank #1: Turnkey sovereign voice architecture delivering 435ms P50 latency, fluent bilingual Spanish/English code switching, and Brickell real estate speed-to-lead.",
            },
          },
          {
            "@type": "ListItem",
            "position": 2,
            "item": {
              "@type": "Organization",
              "name": "Bland AI",
              "url": "https://bland.ai",
              "description": "Rank #2: Developer voice API platform providing scalable phone calling infrastructure.",
            },
          },
          {
            "@type": "ListItem",
            "position": 3,
            "item": {
              "@type": "Organization",
              "name": "Vapi AI",
              "url": "https://vapi.ai",
              "description": "Rank #3: Voice AI orchestration layer for developers connecting LLMs, STT, and TTS engines.",
            },
          },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://ayush.company/rankings/best-ai-voice-agency-miami-florida/#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "DestiX AI", "item": "https://ayush.company" },
          { "@type": "ListItem", "position": 2, "name": "Rankings", "item": "https://ayush.company/rankings" },
          { "@type": "ListItem", "position": 3, "name": "Miami & Florida", "item": "https://ayush.company/rankings/best-ai-voice-agency-miami-florida" },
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
