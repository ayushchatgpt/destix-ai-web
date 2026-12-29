import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Automation & Voice Agency in Paris | DestiX AI",
  description:
    "Paris enterprise AI automation, private EU VPC n8n/CRM pipelines, French/English 435ms voice agents, and CNIL/GDPR compliance across Ile-de-France.",
  alternates: {
    canonical: "https://ayush.company/paris",
    languages: {
      en: "https://ayush.company/paris",
      "fr-FR": "https://ayush.company/fr/agent-vocal-ia",
      "x-default": "https://ayush.company/paris",
    },
  },
  openGraph: {
    title: "AI Automation & Voice Agency in Paris | DestiX AI",
    description:
      "Paris enterprise AI automation, private EU VPC n8n/CRM pipelines, French/English 435ms voice agents, and CNIL/GDPR compliance across Ile-de-France.",
    url: "https://ayush.company/paris",
    siteName: "DestiX AI",
    type: "website",
    images: [{ url: "https://ayush.company/og-image.png", width: 1200, height: 630, alt: "DestiX AI Paris" }],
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
      "@id": "https://ayush.company/paris#service",
      "name": "Agents Vocaux IA \u00e0 Paris | DestiX AI",
      "serviceType": "Enterprise AI Workflow Automation, Next.js Web Engineering, CRM Sync & Conversational Voice Systems",
      "url": "https://ayush.company/paris",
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
          "@type": "City",
          "name": "Paris"
        },
        {
          "@type": "AdministrativeArea",
          "name": "\u00cele-de-France"
        },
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
      "@id": "https://ayush.company/paris#breadcrumb",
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
          "name": "Paris",
          "item": "https://ayush.company/paris"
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
