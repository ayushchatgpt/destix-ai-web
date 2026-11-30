import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DPDP Act 2023 & Rules 2025 for Voice AI in India: Call Recordings & Consent | DestiX AI",
  description:
    "Complete legal and engineering guide to Digital Personal Data Protection (DPDP) Act 2023 compliance for AI voice agents in India: call recordings, consent notices, data fiduciary duties, storage localization, and CERT-In reporting.",
  alternates: {
    canonical: "https://ayush.company/guides/dpdp-act-voice-ai",
  },
  openGraph: {
    title: "DPDP Act 2023 & Rules 2025 for Voice AI in India | DestiX AI",
    description:
      "Engineering blueprint for DPDP Act compliance in voice AI telephony: call audio consent, data fiduciary obligations, right to withdraw, and retention limits.",
    url: "https://ayush.company/guides/dpdp-act-voice-ai",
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
                "@id": "https://ayush.company/guides/dpdp-act-voice-ai#article",
                "headline": "The DPDP Act 2023 and DPDP Rules 2025 for Voice AI: Call Recordings, Consent and Data Governance",
                "description": "Comprehensive legal and technical specification explaining how enterprise voice AI systems comply with India's Digital Personal Data Protection Act.",
                "url": "https://ayush.company/guides/dpdp-act-voice-ai",
                "datePublished": "2026-11-28T00:00:00+05:30",
                "dateModified": "2026-11-30T14:12:00+05:30",
                "citation": [
                  "https://www.meity.gov.in/content/digital-personal-data-protection-act-2023",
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
                  "cssSelector": ["h1", ".aeo-summary", ".compliance-pillars"]
                }
              },
              {
                "@type": "FAQPage",
                "@id": "https://ayush.company/guides/dpdp-act-voice-ai#faq",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "Is recording a phone call with an AI voice agent legal under the DPDP Act in India?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Yes, provided the AI agent issues a clear, upfront audio notice and obtains caller consent before recording, or has an established lawful basis (such as fulfilling an explicit customer request). DestiX AI voice agents incorporate compliant audio notice headers in English, Hindi, and regional languages within the first 4 seconds of call connection."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "What are the penalties for non-compliance under India's DPDP Act for voice data?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "The DPDP Act 2023 empowers the Data Protection Board of India to levy penalties of up to ₹250 crore per breach for failure to implement reasonable security safeguards preventing personal data breaches, and up to ₹200 crore for failure to give notice or obtain proper consent."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Does DestiX AI store call recordings in India to satisfy data localization?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Yes. DestiX AI provisions private sovereign cloud clusters located strictly in AWS Mumbai (ap-south-1) and GCP Delhi (asia-south2). Voice audio streams and transcripts never leave Indian territorial borders, fully satisfying DPDP sovereignty mandates."
                    }
                  }
                ]
              },
              {
                "@type": "BreadcrumbList",
                "@id": "https://ayush.company/guides/dpdp-act-voice-ai#breadcrumb",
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
                    "name": "DPDP Act Voice AI Compliance",
                    "item": "https://ayush.company/guides/dpdp-act-voice-ai"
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
