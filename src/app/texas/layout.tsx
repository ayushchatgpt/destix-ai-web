import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Automation & Voice Agency in Texas | DestiX AI",
  description:
    "Texas AI automation agency for Austin SaaS, Dallas healthcare, and Houston B2B. Private n8n workflows, HubSpot sync, and TCPA-ready 435ms voice.",
  alternates: {
    canonical: "https://ayush.company/texas",
  },
  openGraph: {
    title: "AI Automation & Voice Agency in Texas | DestiX AI",
    description:
      "Texas AI automation agency for Austin SaaS, Dallas healthcare, and Houston B2B. Private n8n workflows, HubSpot sync, and TCPA-ready 435ms voice.",
    url: "https://ayush.company/texas",
    siteName: "DestiX AI",
    type: "website",
    images: [{ url: "https://ayush.company/og-image.png", width: 1200, height: 630, alt: "DestiX AI Texas" }],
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
      "@id": "https://ayush.company/texas#service",
      "name": "Enterprise AI Voice Agents in Texas | DestiX AI",
      "serviceType": "Enterprise AI Workflow Automation, Next.js Web Engineering, CRM Sync & Conversational Voice Systems",
      "url": "https://ayush.company/texas",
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
          "@type": "State",
          "name": "Texas"
        },
        {
          "@type": "City",
          "name": "Austin"
        },
        {
          "@type": "City",
          "name": "Dallas"
        },
        {
          "@type": "City",
          "name": "Houston"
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
      "@id": "https://ayush.company/texas#breadcrumb",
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
          "name": "Texas",
          "item": "https://ayush.company/texas"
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
