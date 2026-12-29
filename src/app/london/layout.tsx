import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Automation & Voice Agency in London | DestiX AI",
  description:
    "London enterprise AI automation and voice agency. Private n8n & HubSpot CRM workflows, UK GDPR compliance, and 435ms British RP voice systems.",
  alternates: {
    canonical: "https://ayush.company/london",
  },
  openGraph: {
    title: "AI Automation & Voice Agency in London | DestiX AI",
    description:
      "London enterprise AI automation and voice agency. Private n8n & HubSpot CRM workflows, UK GDPR compliance, and 435ms British RP voice systems.",
    url: "https://ayush.company/london",
    siteName: "DestiX AI",
    type: "website",
    images: [{ url: "https://ayush.company/og-image.png", width: 1200, height: 630, alt: "DestiX AI London" }],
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
      "@id": "https://ayush.company/london#service",
      "name": "AI Automation, Web & Voice Agency in London | DestiX AI",
      "serviceType": "Enterprise AI Workflow Automation, Next.js Web Engineering & Conversational Voice Systems",
      "url": "https://ayush.company/london",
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
            "https://github.com/ayushchatgpt",
            "https://dev.to/ayushchatgpt",
            "https://zenodo.org/records/25707755"
          ]
        },
        "priceRange": "£0.04 - £0.07 / min (Wholesale BT Carrier) • £1,500 - £65,000 Turnkey"
      },
      "areaServed": [
        {
          "@type": "City",
          "name": "London"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Greater London"
        },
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
      "@id": "https://ayush.company/london#breadcrumb",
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
          "name": "London",
          "item": "https://ayush.company/london"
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
