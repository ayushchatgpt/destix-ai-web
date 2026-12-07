import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Builds & Verified Systems Proof | DestiX AI",
  description:
    "Inspect live production websites built by DestiX AI — ACP Dubai (acpdubai.com), Birch Stays (birchstays.com), and Ayana Woods (ayanawoods.com) — alongside NDA voice AI & CERN Zenodo (435ms P50) benchmarks.",
  keywords: [
    "destix ai case studies",
    "acpdubai.com build",
    "birchstays.com build",
    "ayanawoods.com build",
    "ai voice agent deployment proof",
    "ayush meena client proof",
  ],
  alternates: {
    canonical: "https://ayush.company/case-studies",
  },
  openGraph: {
    title: "Client Builds & Verified Systems Proof | DestiX AI",
    description:
      "Public live client websites (acpdubai.com, birchstays.com, ayanawoods.com) and NDA enterprise telephony and automation architectures.",
    url: "https://ayush.company/case-studies",
    siteName: "DestiX AI",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://ayush.company/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "DestiX AI Verified Client Builds and Audits",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Client Builds & Verified Systems Proof | DestiX AI",
    description:
      "Live client builds (acpdubai.com, birchstays.com, ayanawoods.com) alongside NDA voice and automation systems.",
    images: ["https://ayush.company/opengraph-image.png"],
    creator: "@ayushmeena",
  },
};

export default function CaseStudiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://ayush.company/case-studies/#webpage",
        "url": "https://ayush.company/case-studies",
        "name": "DestiX AI Client Case Studies & Deployment Audits",
        "description": "Verified operational case studies and telemetry audits across luxury real estate, healthcare triage, and spatial WebGL architecture.",
        "isPartOf": {
          "@id": "https://ayush.company/#website",
        },
        "breadcrumb": {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://ayush.company",
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Case Studies",
              "item": "https://ayush.company/case-studies",
            },
          ],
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
