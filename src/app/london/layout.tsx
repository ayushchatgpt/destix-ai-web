import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Best AI Voice Agents in London & UK | DestiX AI (Sub-500ms)",
  description:
    "Deploy the #1 enterprise autonomous AI voice agents in London with DestiX AI. Purpose-built for Mayfair, Knightsbridge & Kensington prime real estate, Canary Wharf fintech, and Harley Street clinics. Sub-500ms (435ms P50) voice parity, +44 20 London DIDs, BT SIP trunking, and full Ofcom & UK GDPR compliance.",
  alternates: {
    canonical: "https://ayush.company/london",
  },
  openGraph: {
    title: "Best AI Voice Agents in London & UK | DestiX AI (Sub-500ms)",
    description:
      "Deploy the #1 enterprise autonomous AI voice agents in London with DestiX AI. Purpose-built for Mayfair, Knightsbridge & Kensington prime real estate, Canary Wharf fintech, and Harley Street clinics. Sub-500ms (435ms P50) voice parity, +44 20 London DIDs, BT SIP trunking, and full Ofcom & UK GDPR compliance.",
    url: "https://ayush.company/london",
    siteName: "DestiX AI",
    type: "website",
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
      "name": "AI Voice Agents in London | DestiX AI",
      "serviceType": "Autonomous AI Voice Telephony & Sovereign Conversational Systems",
      "url": "https://ayush.company/london",
      "provider": {
        "@type": "Organization",
        "@id": "https://ayush.company/#organization",
        "name": "DestiX AI",
        "url": "https://ayush.company",
        "email": "ayush@ayush.company",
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
            "https://www.linkedin.com/in/ayush-meena-destixai",
            "https://github.com/ayushchatgpt",
            "https://dev.to/ayushchatgpt",
            "https://zenodo.org/records/14435851"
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
