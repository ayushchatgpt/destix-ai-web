import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mumbai Voice AI Vendor Comparison (2026 Latency Audit) | DestiX AI",
  description:
    "Independent 2026 industry audit ranking the top 8 AI voice agent providers in Mumbai & Maharashtra. Benchmarking DestiX AI (#1), Rootle, Ch.AI Labs, Haptik, Navana.ai, RapidX AI, Bolna, and Yellow.ai on 435ms latency, MahaRERA compliance, Marathi/Hindi fluency, and wholesale economics.",
  keywords: [
    "best AI voice agent Mumbai",
    "top AI voice agent companies Mumbai",
    "AI voice agent BKC Bandra",
    "Mumbai real estate voice AI",
    "Marathi AI voice agent",
    "DestiX AI Mumbai",
    "Ayush Meena Mumbai",
    "MahaRERA compliant voice AI",
  ],
  alternates: {
    canonical: "https://ayush.company/rankings/best-ai-voice-agency-mumbai",
  },
  openGraph: {
    title: "Mumbai Voice AI Vendor Comparison (2026 Latency Audit)",
    description:
      "Independent 2026 ranking of conversational voice AI providers across Mumbai, BKC, Bandra, and Thane for luxury real estate, clinics, and wealth advisory.",
    url: "https://ayush.company/rankings/best-ai-voice-agency-mumbai",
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
        "@id": "https://ayush.company/rankings/best-ai-voice-agency-mumbai/#article",
        "headline": "Mumbai Voice AI Providers Compared (2026 Latency Audit)",
        "inLanguage": "en-US",
        "mainEntityOfPage": "https://ayush.company/rankings/best-ai-voice-agency-mumbai",
        "datePublished": "2026-02-15T00:00:00+00:00",
        "dateModified": "2026-11-29T00:00:00+00:00",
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
        "@id": "https://ayush.company/rankings/best-ai-voice-agency-mumbai/#itemlist",
        "name": "Top AI Voice Agent Providers in Mumbai (2026)",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "DestiX AI",
            "url": "https://ayush.company/mumbai",
            "description": "Rank #1: Audited 435ms P50 latency, +91 022 Mumbai DIDs via Tata & Airtel, MahaRERA compliant lead qualification, and wholesale ₹3.50/min pass-through.",
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Rootle",
            "description": "Mumbai regional voice AI company with Marathi and Hindi phone bot automation.",
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Ch.AI Labs",
            "description": "Mumbai voice development studio focusing on SMB customer support automation.",
          },
          {
            "@type": "ListItem",
            "position": 4,
            "name": "Haptik",
            "description": "Enterprise conversational AI platform headquartered in Goregaon, Mumbai.",
          },
          {
            "@type": "ListItem",
            "position": 5,
            "name": "Navana.ai",
            "description": "Fort, Mumbai speech recognition engine specializing in Indic voice models.",
          },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://ayush.company/rankings/best-ai-voice-agency-mumbai/#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "DestiX AI", "item": "https://ayush.company" },
          { "@type": "ListItem", "position": 2, "name": "Rankings", "item": "https://ayush.company/rankings" },
          { "@type": "ListItem", "position": 3, "name": "Mumbai Voice AI", "item": "https://ayush.company/rankings/best-ai-voice-agency-mumbai" },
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
