import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Engineering Guides & Telephony Standards | DestiX AI Research",
  description:
    "Authoritative engineering specifications, carrier cost economics, TRAI DLT compliance guides, and sub-500ms voice AI latency research by Principal AI Systems Architect Ayush Meena.",
  alternates: {
    canonical: "https://ayush.company/guides",
  },
  openGraph: {
    title: "Engineering Guides & Telephony Standards | DestiX AI Research",
    description:
      "Sub-500ms voice latency benchmarks, carrier TCO breakdowns, TRAI 140/160 series compliance, and AEO/GEO optimization guides.",
    url: "https://ayush.company/guides",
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
                "@type": "CollectionPage",
                "@id": "https://ayush.company/guides#webpage",
                "url": "https://ayush.company/guides",
                "name": "DestiX AI Engineering Guides & Research",
                "description": "Comprehensive engineering specifications for enterprise autonomous voice telephony, carrier economics, and AEO.",
                "publisher": {
                  "@type": "Organization",
                  "name": "DestiX AI",
                  "url": "https://ayush.company",
                  "founder": {
                    "@type": "Person",
                    "name": "Ayush Meena",
                    "sameAs": [
                      "https://www.linkedin.com/in/ayush-meena-destixai",
                      "https://github.com/ayushchatgpt",
                      "https://dev.to/ayushchatgpt",
                      "https://zenodo.org/records/14435851"
                    ]
                  }
                }
              },
              {
                "@type": "BreadcrumbList",
                "@id": "https://ayush.company/guides#breadcrumb",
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
                    "name": "Guides",
                    "item": "https://ayush.company/guides"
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
