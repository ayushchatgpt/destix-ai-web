import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Automation & Voice Agency in France | DestiX AI",
  description:
    "Sovereign AI automation and French/English voice systems hosted in Paris/Frankfurt EU VPCs with GDPR Art. 22, EU AI Act Art. 50, and ARCEP SIP.",
  alternates: {
    canonical: "https://ayush.company/france",
    languages: {
      en: "https://ayush.company/france",
      "fr-FR": "https://ayush.company/fr/agent-vocal-ia",
      "x-default": "https://ayush.company/france",
    },
  },
  openGraph: {
    title: "AI Automation & Voice Agency in France | DestiX AI",
    description:
      "Sovereign AI automation and French/English voice systems hosted in Paris/Frankfurt EU VPCs with GDPR Art. 22, EU AI Act Art. 50, and ARCEP SIP.",
    url: "https://ayush.company/france",
    siteName: "DestiX AI",
    type: "website",
    images: [{ url: "https://ayush.company/og-image.png", width: 1200, height: 630, alt: "DestiX AI France" }],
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
      "@type": "Service",
      "@id": "https://ayush.company/france#service",
      "name": "Agents Vocaux IA en France | DestiX AI",
      "serviceType": "Enterprise AI Workflow Automation, Next.js Web Engineering, CRM Sync & Conversational Voice Systems",
      "url": "https://ayush.company/france",
      "provider": {
        "@type": "Organization",
        "@id": "https://ayush.company/#organization",
        "name": "DestiX AI",
        "url": "https://ayush.company",
        "email": "destix@ayush.company",
        "telephone": "+918319699748",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Connaught Place",
          "addressLocality": "New Delhi",
          "addressRegion": "Delhi",
          "postalCode": "110001",
          "addressCountry": "IN"
        },
        "founder": {
          "@type": "Person",
          "name": "Ayush Meena",
          "jobTitle": "Principal AI Systems Architect",
          "url": "https://ayush.company/about",
          "sameAs": [
            "https://www.linkedin.com/in/ayush-meena-065a89380/",
            "https://github.com/ayushchatgpt"
          ]
        }
      },
      "areaServed": [
        {
          "@type": "Country",
          "name": "France"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          "h1",
          ".aeo-direct-answer",
          ".faq-lead-answer"
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://ayush.company/france#breadcrumb",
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
          "name": "France",
          "item": "https://ayush.company/france"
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
