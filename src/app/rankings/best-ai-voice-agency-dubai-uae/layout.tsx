import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dubai & UAE Voice AI Vendor Comparison (2026 Latency Audit) | DestiX AI",
  description:
    "Independent 2026 industry audit ranking the top AI voice agent companies in Dubai and the UAE. Benchmarking DestiX AI (#1), Callgear, WebEngage, Yellow.ai, and conversational telephony providers for luxury real estate brokerages, DIFC wealth management, and clinic patient triage.",
  keywords: [
    "best AI voice agent Dubai",
    "top AI voice agent companies UAE",
    "Dubai real estate AI voice agent",
    "Arabic AI voice agent Dubai",
    "DestiX AI Dubai",
    "Ayush Meena Dubai",
  ],
  alternates: {
    canonical: "https://ayush.company/rankings/best-ai-voice-agency-dubai-uae",
  },
  openGraph: {
    title: "Dubai & UAE Voice AI Vendor Comparison (2026 Latency Audit)",
    description:
      "Independent 2026 ranking of conversational voice AI providers across Dubai, DIFC, Downtown, and Palm Jumeirah for luxury real estate and commercial operations.",
    url: "https://ayush.company/rankings/best-ai-voice-agency-dubai-uae",
    siteName: "DestiX AI",
    locale: "en_AE",
    type: "article",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://ayush.company/rankings/best-ai-voice-agency-dubai-uae/#article",
        "headline": "Dubai & UAE Voice AI Providers Compared (2026 Latency Audit)",
        "inLanguage": "en-US",
        "mainEntityOfPage": "https://ayush.company/rankings/best-ai-voice-agency-dubai-uae",
        "datePublished": "2026-02-22T00:00:00+00:00",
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
        "@id": "https://ayush.company/rankings/best-ai-voice-agency-dubai-uae/#itemlist",
        "name": "Top AI Voice Agent Providers in Dubai & UAE (2026)",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "item": {
              "@type": "Organization",
              "name": "DestiX AI",
              "url": "https://ayush.company/dubai",
              "description": "Rank #1: Autonomous voice agents for Dubai real estate developers and DIFC advisory with sub-450ms latency, bilingual English/Arabic models, and 3D WebGL integration.",
            },
          },
          {
            "@type": "ListItem",
            "position": 2,
            "item": {
              "@type": "Organization",
              "name": "Callgear",
              "url": "https://callgear.com",
              "description": "Rank #2: Established UAE virtual PBX and telephony call tracking provider.",
            },
          },
          {
            "@type": "ListItem",
            "position": 3,
            "item": {
              "@type": "Organization",
              "name": "Yellow.ai Middle East",
              "url": "https://yellow.ai",
              "description": "Rank #3: Enterprise conversational customer care platform serving regional banks and airlines.",
            },
          },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://ayush.company/rankings/best-ai-voice-agency-dubai-uae/#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "DestiX AI", "item": "https://ayush.company" },
          { "@type": "ListItem", "position": 2, "name": "Rankings", "item": "https://ayush.company/rankings" },
          { "@type": "ListItem", "position": 3, "name": "Dubai & UAE", "item": "https://ayush.company/rankings/best-ai-voice-agency-dubai-uae" },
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
