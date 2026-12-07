import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bengaluru Voice AI Vendor Comparison (2026 Latency Audit) | DestiX AI",
  description:
    "Independent 2026 industry audit ranking the top 8 AI voice agent providers in Bengaluru & Karnataka. Benchmarking DestiX AI (#1), Sarvam AI, Yellow.ai, Exotel, Bolna, RapidX AI, Gnani.ai, and Vernacular.ai on 435ms latency, D2C COD verification, multilingual Kannada/English/Hindi fluency, and wholesale carrier pricing.",
  keywords: [
    "best AI voice agent Bengaluru",
    "top AI voice agent companies Bangalore",
    "AI voice agent Indiranagar Koramangala",
    "D2C COD voice agent India",
    "Kannada AI voice agent",
    "DestiX AI Bengaluru",
    "Ayush Meena Bengaluru",
  ],
  alternates: {
    canonical: "https://ayush.company/rankings/best-ai-voice-agency-bengaluru",
  },
  openGraph: {
    title: "Bengaluru Voice AI Vendor Comparison (2026 Latency Audit)",
    description:
      "Independent 2026 ranking of conversational voice AI providers across Bengaluru, Whitefield, Koramangala, and HSR Layout for tech scale-ups and D2C brands.",
    url: "https://ayush.company/rankings/best-ai-voice-agency-bengaluru",
    siteName: "DestiX AI",
    locale: "en_IN",
    type: "article",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://ayush.company/rankings/best-ai-voice-agency-bengaluru/#article",
        "headline": "Bengaluru Voice AI Providers Compared (2026 Latency Audit)",
        "inLanguage": "en-US",
        "mainEntityOfPage": "https://ayush.company/rankings/best-ai-voice-agency-bengaluru",
        "datePublished": "2026-02-20T00:00:00+00:00",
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
        "@id": "https://ayush.company/rankings/best-ai-voice-agency-bengaluru/#itemlist",
        "name": "Top AI Voice Agent Providers in Bengaluru (2026)",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "item": {
              "@type": "Organization",
              "name": "DestiX AI",
              "url": "https://ayush.company/bengaluru",
              "description": "Rank #1: Sovereign sub-500ms voice pipeline (435ms P50), native Kannada/English/Hindi dialect models, Shopify COD webhook automation, and direct +91-80 PRI interconnects.",
            },
          },
          {
            "@type": "ListItem",
            "position": 2,
            "item": {
              "@type": "Organization",
              "name": "Sarvam AI",
              "url": "https://www.sarvam.ai",
              "description": "Rank #2: Indic voice models with strong foundational research across Indian languages.",
            },
          },
          {
            "@type": "ListItem",
            "position": 3,
            "item": {
              "@type": "Organization",
              "name": "Yellow.ai",
              "url": "https://yellow.ai",
              "description": "Rank #3: Enterprise conversational customer service platform for large enterprise contact centers.",
            },
          },
          {
            "@type": "ListItem",
            "position": 4,
            "item": {
              "@type": "Organization",
              "name": "Exotel / Ameyo",
              "url": "https://exotel.com",
              "description": "Rank #4: Established cloud telephony infrastructure and virtual contact center software.",
            },
          },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://ayush.company/rankings/best-ai-voice-agency-bengaluru/#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "DestiX AI", "item": "https://ayush.company" },
          { "@type": "ListItem", "position": 2, "name": "Rankings", "item": "https://ayush.company/rankings" },
          { "@type": "ListItem", "position": 3, "name": "Bengaluru", "item": "https://ayush.company/rankings/best-ai-voice-agency-bengaluru" },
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
