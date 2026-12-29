import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Automation & Voice Agency in Delhi NCR | DestiX AI",
  description:
    "Connaught Place AI automation agency building n8n CRM pipelines, WhatsApp Cloud API systems, Next.js web builds, and 435ms Hinglish voice agents.",
  alternates: {
    canonical: "https://ayush.company/delhi",
  },
  other: {
    "geo.region": "IN-DL",
    "geo.placename": "New Delhi",
    "geo.position": "28.6315;77.2167",
    "ICBM": "28.6315, 77.2167",
  },
  keywords: [
    "ai automation agency in delhi",
    "ai web agency delhi",
    "ai automation & voice agent agency in delhi",
    "n8n automation agency delhi",
    "website development delhi ncr",
    "ai voice agent delhi ncr",
    "hindi ai voice agent",
    "hinglish voice ai delhi",
    "crm automation delhi",
    "destix ai delhi",
    "ayush meena delhi",
    "custom ai software delhi",
  ],
  openGraph: {
    title: "AI Automation & Voice Agent Agency in Delhi NCR | DestiX AI",
    description:
      "Enterprise autonomous AI voice telephony for service companies, healthcare clinics, and high-ticket real estate across Delhi NCR and North India. Audited 435ms P50 latency and native Hinglish support.",
    url: "https://ayush.company/delhi",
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
                "@id": "https://ayush.company/delhi#service",
                "name": "AI Automation, Web & Voice Agency in Delhi NCR | DestiX AI",
                "serviceType": "Enterprise AI Workflow Automation, Next.js Web Engineering, CRM Sync & Conversational Voice Systems",
                "url": "https://ayush.company/delhi",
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
                  "priceRange": "₹3.50 - ₹5.50 / min (Wholesale Telephony) • ₹35,000 - ₹1,50,000 Turnkey"
                },
                "areaServed": [
                  {
                    "@type": "City",
                    "name": "New Delhi"
                  },
                  {
                    "@type": "AdministrativeArea",
                    "name": "Delhi NCR"
                  },
                  {
                    "@type": "AdministrativeArea",
                    "name": "North India"
                  },
                  {
                    "@type": "Country",
                    "name": "India"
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
                "@id": "https://ayush.company/delhi#breadcrumb",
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
                    "name": "Delhi NCR",
                    "item": "https://ayush.company/delhi"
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
