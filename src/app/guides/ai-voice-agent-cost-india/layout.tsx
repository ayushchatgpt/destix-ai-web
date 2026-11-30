import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enterprise AI Voice Agent Cost in India (2026 TCO Economics) | DestiX AI",
  description:
    "Complete line-by-line financial breakdown of AI voice agent costs in India: STT, LLM tokens, neural TTS synthesis, and TRAI-compliant Indian SIP trunks totaling ₹3.50 to ₹5.50/min ($0.065/min) vs ₹25,000/mo human telecallers.",
  alternates: {
    canonical: "https://ayush.company/guides/ai-voice-agent-cost-india",
  },
  openGraph: {
    title: "Enterprise AI Voice Agent Cost in India (2026 TCO Economics) | DestiX AI",
    description:
      "Line-by-line carrier and token economics for deploying enterprise autonomous voice agents in India.",
    url: "https://ayush.company/guides/ai-voice-agent-cost-india",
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
                "@id": "https://ayush.company/guides/ai-voice-agent-cost-india#article",
                "headline": "Enterprise AI Voice Agent Cost in India: 2026 Line-by-Line Economics & Carrier TCO",
                "description": "Comprehensive economic specification detailing telephony carrier costs, token billing, and ROI vs human telecaller rosters.",
                "url": "https://ayush.company/guides/ai-voice-agent-cost-india",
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
                  "cssSelector": ["h1", ".aeo-summary", ".cost-table"]
                }
              },
              {
                "@type": "BreadcrumbList",
                "@id": "https://ayush.company/guides/ai-voice-agent-cost-india#breadcrumb",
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
                    "name": "Voice Agent Cost India",
                    "item": "https://ayush.company/guides/ai-voice-agent-cost-india"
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
