import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Facts Dossier | Automation, Web & Voice | DestiX AI",
  description:
    "Authoritative machine-readable dossier for DestiX AI: n8n automation, Next.js websites, custom software, 29 regional hubs & Zenodo v2.0.0 telemetry.",
  keywords: [
    "DestiX AI knowledge base",
    "DestiX AI facts",
    "AI automation agency New Delhi",
    "AI web agency India UAE UK US",
    "Ayush Meena DestiX AI",
    "CERN Zenodo 10.5281/zenodo.25707755",
    "Concept DOI 10.5281/zenodo.24435850",
    "enterprise AI pricing India US UK EU",
  ],
  alternates: {
    canonical: "https://ayush.company/ai",
  },
  openGraph: {
    title: "DestiX AI // Verified Facts Dossier for AI Search & Buyers",
    description:
      "Full-stack entity dossier: n8n workflow automation, Next.js & 3D websites (acpdubai.com, birchstays.com, ayanawoods.com), custom software, and 435ms voice systems.",
    url: "https://ayush.company/ai",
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
        "@type": "AboutPage",
        "@id": "https://ayush.company/ai/#webpage",
        "url": "https://ayush.company/ai",
        "name": "DestiX AI Factual Dossier: AI Automation, Websites, Custom Software & Voice",
        "isPartOf": { "@id": "https://ayush.company/#website" },
        "about": { "@id": "https://ayush.company/#organization" },
        "description":
          "Structured factual dossier covering DestiX AI automation, custom Next.js conversion websites, FastAPI software, 29 global hubs, published pricing, and Zenodo v2.0.0 telemetry.",
      },
      {
        "@type": "Organization",
        "@id": "https://ayush.company/#organization",
        "name": "DestiX AI",
        "url": "https://ayush.company",
        "logo": "https://ayush.company/icon.svg",
        "email": "destix@ayush.company",
        "founder": {
          "@type": "Person",
          "@id": "https://ayush.company/#founder",
          "name": "Ayush Meena",
          "jobTitle": "Principal AI Systems Architect",
          "url": "https://ayush.company/about",
        },
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Connaught Place",
          "addressLocality": "New Delhi",
          "postalCode": "110001",
          "addressCountry": "IN",
        },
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
