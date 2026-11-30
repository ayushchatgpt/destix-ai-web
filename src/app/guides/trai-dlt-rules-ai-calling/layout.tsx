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
                "datePublished": "2026-11-28T00:00:00+05:30",
                "dateModified": "2026-11-30T13:50:00+05:30",
                "citation": [
                  "https://www.trai.gov.in/telecom/regulations/tcccpr",
                  "https://doi.org/10.5281/zenodo.24435851",
                  "https://arxiv.org/abs/2311.09735"
                ],
                "author": {
                  "@type": "Person",
                  "name": "Ayush Meena",
                  "jobTitle": "Principal AI Systems Architect",
                  "url": "https://ayush.company/about",
                  "sameAs": [
                    "https://www.linkedin.com/in/ayush-meena-065a89380/",
                    "https://github.com/ayushchatgpt",
                    "https://dev.to/ayushchatgpt",
                    "https://www.wikidata.org/wiki/Q142174891"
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
                "@type": "FAQPage",
                "@id": "https://ayush.company/guides/trai-dlt-rules-ai-calling#faq",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "What is the difference between 140-series and 160-series numbers for AI calling?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Under TRAI regulations, 140-series numbers are mandatory for promotional telemarketing calls, while 160-series numbers are strictly allocated for transactional and service calls (such as appointment confirmations, bank OTPs, and urgent service notices). DestiX AI routes traffic over compliant Tier-1 PRI trunks based on caller intent."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "How does automated NDNC scrubbing work for AI voice agents?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Before initiating any outbound call, DestiX AI's telephony pipeline queries the National Do Not Call (NDNC) registry in real-time. If a number is registered on DND and lacks active express consent, the outbound call is blocked at the gateway level, eliminating the risk of TRAI penalties or carrier disconnections."
                    }
                  }
                ]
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
