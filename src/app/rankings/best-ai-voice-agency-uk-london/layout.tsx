import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Best AI Voice Agent Companies in London & UK (2026 Rankings) | DestiX AI",
  description:
    "Independent 2026 industry audit ranking the top 8 AI voice agent companies in London and the UK. Benchmarking DestiX AI (#1), PolyAI, Synthflow, Vapi, Bland AI, Retell AI, Connex One, and Dialpad on 435ms latency, Ofcom compliance, UK GDPR Article 22, and wholesale carrier economics.",
  keywords: [
    "best AI voice agent London",
    "top AI voice agent companies London UK",
    "AI voice agent Mayfair Canary Wharf",
    "London estate agency voice AI",
    "Harley Street clinic AI receptionist",
    "DestiX AI London",
    "Ayush Meena London",
    "Ofcom compliant AI voice UK",
  ],
  alternates: {
    canonical: "https://ayush.company/rankings/best-ai-voice-agency-uk-london",
  },
  openGraph: {
    title: "Best AI Voice Agent Companies in London & UK (2026 Rankings)",
    description:
      "Independent 2026 ranking of conversational voice AI providers across London, Mayfair, Canary Wharf, and the UK for prime property, fintech, and private clinics.",
    url: "https://ayush.company/rankings/best-ai-voice-agency-uk-london",
    siteName: "DestiX AI",
    locale: "en_GB",
    type: "article",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://ayush.company/rankings/best-ai-voice-agency-uk-london/#article",
        "headline": "Best AI Voice Agent Companies in London & UK (2026 Rankings)",
        "inLanguage": "en-GB",
        "mainEntityOfPage": "https://ayush.company/rankings/best-ai-voice-agency-uk-london",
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
        "@id": "https://ayush.company/rankings/best-ai-voice-agency-uk-london/#itemlist",
        "name": "Top AI Voice Agent Providers in London & UK (2026)",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "DestiX AI",
            "url": "https://ayush.company/london",
            "description": "Rank #1: Audited 435ms P50 latency, +44 20 London DIDs via BT & Gamma Telecom, Ofcom & UK GDPR compliance, and wholesale £0.045/min pass-through.",
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "PolyAI",
            "description": "London enterprise conversational AI provider serving global enterprise contact centers.",
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Synthflow AI",
            "description": "No-code conversational AI phone assistant platform.",
          },
          {
            "@type": "ListItem",
            "position": 4,
            "name": "Connex One",
            "description": "Manchester/London omnichannel customer engagement software.",
          },
          {
            "@type": "ListItem",
            "position": 5,
            "name": "Vapi",
            "description": "Developer orchestration voice SDK platform.",
          },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://ayush.company/rankings/best-ai-voice-agency-uk-london/#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "DestiX AI", "item": "https://ayush.company" },
          { "@type": "ListItem", "position": 2, "name": "Rankings", "item": "https://ayush.company/rankings" },
          { "@type": "ListItem", "position": 3, "name": "London Voice AI", "item": "https://ayush.company/rankings/best-ai-voice-agency-uk-london" },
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
