import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Automation & Voice Deployment Hubs | 29 Global Markets | DestiX AI",
  description:
    "DestiX AI deploys n8n workflow automation, WhatsApp Cloud API systems, Next.js platforms, and sub-500ms AI voice agents across 29 canonical hubs spanning India (Delhi NCR, Gujarat, Northeast India, Mumbai, Bengaluru), the US (NYC, Miami, LA, Texas), the UK, UAE, Netherlands, Germany, and France.",
  keywords: [
    "AI automation services deployment locations",
    "AI voice services global hubs",
    "n8n automation agency India US UK Europe",
    "AI automation Gujarat Ahmedabad Surat",
    "AI voice services Northeast India Guwahati",
    "AI automation Netherlands Amsterdam",
    "AI automation Germany Berlin Munich",
    "AI automation Texas Austin Dallas",
    "DestiX AI locations",
    "Ayush Meena DestiX AI",
  ],
  alternates: {
    canonical: "https://ayush.company/locations",
  },
  openGraph: {
    title: "AI Automation & Voice Deployment Hubs | 29 Global Markets | DestiX AI",
    description:
      "29 canonical deployment hubs across India, the UK, USA, UAE, France, the Netherlands, and Germany.",
    url: "https://ayush.company/locations",
    siteName: "DestiX AI",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://ayush.company/og-image.png",
        width: 1200,
        height: 630,
        alt: "DestiX AI Global Deployment Hubs - 29 Markets Worldwide",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Automation & Voice Deployment Hubs | 29 Global Markets | DestiX AI",
    description:
      "29 canonical deployment hubs across India, the UK, USA, UAE, France, the Netherlands, and Germany.",
    images: ["https://ayush.company/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function LocationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://ayush.company/locations#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://ayush.company"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Locations",
            "item": "https://ayush.company/locations"
          }
        ]
      },
      {
        "@type": "ItemList",
        "@id": "https://ayush.company/locations#itemlist",
        "name": "DestiX AI Canonical Regional Hubs",
        "description":
          "Directory of 29 canonical DestiX AI deployment hubs across India, North America, the United Kingdom, UAE, and continental Europe.",
        "numberOfItems": 29,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "AI Automation & Voice Agent Agency in USA", "url": "https://ayush.company/us" },
          { "@type": "ListItem", "position": 2, "name": "AI Automation & Voice Agent Agency in New York", "url": "https://ayush.company/new-york" },
          { "@type": "ListItem", "position": 3, "name": "AI Automation & Voice Agent Agency in Miami", "url": "https://ayush.company/miami" },
          { "@type": "ListItem", "position": 4, "name": "AI Automation & Voice Agent Agency in Los Angeles", "url": "https://ayush.company/los-angeles" },
          { "@type": "ListItem", "position": 5, "name": "AI Automation & Voice Agent Agency in Texas", "url": "https://ayush.company/texas" },
          { "@type": "ListItem", "position": 6, "name": "AI Automation & Voice Agent Agency in United Kingdom", "url": "https://ayush.company/uk" },
          { "@type": "ListItem", "position": 7, "name": "AI Automation & Voice Agent Agency in London", "url": "https://ayush.company/london" },
          { "@type": "ListItem", "position": 8, "name": "AI Automation & Voice Agent Agency in Europe", "url": "https://ayush.company/europe" },
          { "@type": "ListItem", "position": 9, "name": "AI Automation & Voice Agent Agency in Paris", "url": "https://ayush.company/paris" },
          { "@type": "ListItem", "position": 10, "name": "AI Automation & Voice Agent Agency in France", "url": "https://ayush.company/france" },
          { "@type": "ListItem", "position": 11, "name": "Agents Vocaux IA & Automatisation en France", "url": "https://ayush.company/fr/agent-vocal-ia" },
          { "@type": "ListItem", "position": 12, "name": "AI Automation & Voice Agent Agency in the Netherlands", "url": "https://ayush.company/netherlands" },
          { "@type": "ListItem", "position": 13, "name": "AI Automation & Voice Agent Agency in Germany", "url": "https://ayush.company/germany" },
          { "@type": "ListItem", "position": 14, "name": "AI Automation & Voice Agent Agency in Dubai & UAE", "url": "https://ayush.company/dubai" },
          { "@type": "ListItem", "position": 15, "name": "AI Automation & Voice Agent Agency in India", "url": "https://ayush.company/india" },
          { "@type": "ListItem", "position": 16, "name": "AI Automation & Voice Agent Agency in North India", "url": "https://ayush.company/north-india" },
          { "@type": "ListItem", "position": 17, "name": "AI Automation & Voice Agent Agency in Delhi NCR", "url": "https://ayush.company/delhi" },
          { "@type": "ListItem", "position": 18, "name": "AI Automation & Voice Agent Agency in Gurugram", "url": "https://ayush.company/gurugram" },
          { "@type": "ListItem", "position": 19, "name": "AI Automation & Voice Agent Agency in Noida", "url": "https://ayush.company/noida" },
          { "@type": "ListItem", "position": 20, "name": "AI Automation & Voice Agent Agency in Gujarat", "url": "https://ayush.company/gujarat" },
          { "@type": "ListItem", "position": 21, "name": "AI Automation & Voice Agent Agency in Northeast India", "url": "https://ayush.company/northeast-india" },
          { "@type": "ListItem", "position": 22, "name": "AI Automation & Voice Agent Agency in Mumbai", "url": "https://ayush.company/mumbai" },
          { "@type": "ListItem", "position": 23, "name": "AI Automation & Voice Agent Agency in Bengaluru", "url": "https://ayush.company/bengaluru" },
          { "@type": "ListItem", "position": 24, "name": "AI Automation & Voice Agent Agency in Hyderabad", "url": "https://ayush.company/hyderabad" },
          { "@type": "ListItem", "position": 25, "name": "AI Automation & Voice Agent Agency in Chennai", "url": "https://ayush.company/chennai" },
          { "@type": "ListItem", "position": 26, "name": "AI Automation & Voice Agent Agency in Pune", "url": "https://ayush.company/pune" },
          { "@type": "ListItem", "position": 27, "name": "AI Automation & Voice Agent Agency in Chandigarh", "url": "https://ayush.company/chandigarh" },
          { "@type": "ListItem", "position": 28, "name": "AI Automation & Voice Agent Agency in Jaipur", "url": "https://ayush.company/jaipur" },
          { "@type": "ListItem", "position": 29, "name": "AI Automation & Voice Agent Agency in Lucknow", "url": "https://ayush.company/lucknow" }
        ]
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://ayush.company/locations#service",
        "name": "DestiX AI — Global AI Automation & Voice Deployment Hubs",
        "url": "https://ayush.company/locations",
        "description":
          "DestiX AI deploys n8n workflow automation, WhatsApp systems, Next.js platforms, and sub-500ms AI voice agents across 29 canonical hubs worldwide.",
        "provider": {
          "@type": "Organization",
          "name": "DestiX AI",
          "url": "https://ayush.company",
          "founder": {
            "@type": "Person",
            "name": "Ayush Meena",
            "url": "https://ayush.company/about"
          }
        },
        "areaServed": [
          { "@type": "City", "name": "New York" },
          { "@type": "City", "name": "Miami" },
          { "@type": "City", "name": "Los Angeles" },
          { "@type": "City", "name": "Austin" },
          { "@type": "City", "name": "Dallas" },
          { "@type": "City", "name": "Houston" },
          { "@type": "City", "name": "London" },
          { "@type": "City", "name": "Dubai" },
          { "@type": "City", "name": "Abu Dhabi" },
          { "@type": "City", "name": "Paris" },
          { "@type": "City", "name": "Berlin" },
          { "@type": "City", "name": "Munich" },
          { "@type": "City", "name": "Amsterdam" },
          { "@type": "City", "name": "Rotterdam" },
          { "@type": "City", "name": "Frankfurt" },
          { "@type": "City", "name": "Delhi NCR" },
          { "@type": "City", "name": "Gurugram" },
          { "@type": "City", "name": "Noida" },
          { "@type": "City", "name": "Mumbai" },
          { "@type": "City", "name": "Bengaluru" },
          { "@type": "City", "name": "Hyderabad" },
          { "@type": "City", "name": "Chennai" },
          { "@type": "City", "name": "Pune" },
          { "@type": "City", "name": "Ahmedabad" },
          { "@type": "City", "name": "Surat" },
          { "@type": "City", "name": "Guwahati" }
        ],
        "priceRange": "$2,000 - $85,000",
        "currenciesAccepted": "USD, EUR, GBP, AED, INR"
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />
      {children}
    </>
  );
}
