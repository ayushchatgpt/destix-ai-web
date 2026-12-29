import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Automation & Voice Agency in the UK | DestiX AI",
  description:
    "UK AI automation and voice engineering with sovereign AWS London hosting, BT/Gamma SIP telephony, TPS compliance, and n8n/CRM workflows.",
  alternates: {
    canonical: "https://ayush.company/uk",
  },
  openGraph: {
    title: "AI Automation & Voice Agency in the UK | DestiX AI",
    description:
      "UK AI automation and voice engineering with sovereign AWS London hosting, BT/Gamma SIP telephony, TPS compliance, and n8n/CRM workflows.",
    url: "https://ayush.company/uk",
    siteName: "DestiX AI",
    type: "website",
    images: [{ url: "https://ayush.company/og-image.png", width: 1200, height: 630, alt: "DestiX AI United Kingdom" }],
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
      "@id": "https://ayush.company/uk#service",
      "name": "AI Voice Agents in the United Kingdom | DestiX AI",
      "serviceType": "Enterprise AI Workflow Automation, Next.js Web Engineering, CRM Sync & Conversational Voice Systems",
      "url": "https://ayush.company/uk",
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
          "name": "United Kingdom"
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
      "@id": "https://ayush.company/uk#breadcrumb",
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
          "name": "UK",
          "item": "https://ayush.company/uk"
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
