import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "TRAI DLT Compliance & Regulations for Enterprise AI Calling (140/160 Series) | DestiX AI",
  description:
    "Complete technical blueprint for TRAI TCCCPR compliance, 140/160 series number allocation, NDNC registry scrubbing, and telco header whitelisting for AI voice agents on Jio, Airtel, and Vi.",
  alternates: {
    canonical: "https://ayush.company/guides/trai-dlt-rules-ai-calling",
  },
  openGraph: {
    title: "TRAI DLT Compliance & Regulations for Enterprise AI Calling (140/160 Series) | DestiX AI",
    description:
      "Enterprise compliance guide for TRAI DLT registration, 140/160 series virtual PRI allocation, and NDNC scrubbing in India.",
    url: "https://ayush.company/guides/trai-dlt-rules-ai-calling",
    siteName: "DestiX AI",
    type: "article",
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
                "@type": "TechArticle",
                "@id": "https://ayush.company/guides/trai-dlt-rules-ai-calling#article",
                "headline": "TRAI DLT Compliance & Regulations for Enterprise AI Calling (140/160 Series)",
                "description": "Technical and regulatory blueprint for enterprise AI telephony compliance under TRAI TCCCPR regulations.",
                "url": "https://ayush.company/guides/trai-dlt-rules-ai-calling",
                "author": {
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
                "publisher": {
                  "@type": "Organization",
                  "name": "DestiX AI",
                  "url": "https://ayush.company"
                },
                "speakable": {
                  "@type": "SpeakableSpecification",
                  "cssSelector": ["h1", ".aeo-summary", ".compliance-rules"]
                }
              },
              {
                "@type": "BreadcrumbList",
                "@id": "https://ayush.company/guides/trai-dlt-rules-ai-calling#breadcrumb",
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
                  },
                  {
                    "@type": "ListItem",
                    "position": 3,
                    "name": "TRAI DLT Rules AI Calling",
                    "item": "https://ayush.company/guides/trai-dlt-rules-ai-calling"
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
