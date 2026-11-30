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
                "datePublished": "2026-11-28T00:00:00+05:30",
                "dateModified": "2026-11-30T13:50:00+05:30",
                "citation": [
                  "https://doi.org/10.5281/zenodo.24435851",
                  "https://www.trai.gov.in/telecom/regulations/tcccpr",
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
                  "cssSelector": ["h1", ".aeo-summary", ".cost-table"]
                }
              },
              {
                "@type": "FAQPage",
                "@id": "https://ayush.company/guides/ai-voice-agent-cost-india#faq",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "How much does an AI voice agent really cost in India per minute?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "True unbundled carrier costs in India range from ₹3.51 to ₹4.21 per conversation minute: Deepgram Nova-3 STT (₹0.36/min) + Groq Llama-3.3 70B tokens (₹0.85/min) + Cartesia Sonic streaming TTS (₹1.10/min) + Tata/Airtel SIP carriage (₹1.20–₹1.90/min). DestiX AI passes these raw minutes through at wholesale rates with 0% platform markups."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "How does an AI voice agent compare financially to human telecallers in India?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "A human telecaller in India costs ₹22,000–₹35,000 per month and delivers 1,800 to 2,400 connected minutes (~₹11–₹16 per minute) with a 28% monthly churn rate. An enterprise AI voice agent delivers equivalent volume at ₹3.50–₹5.50 per minute with zero ramp-up time, 100% script adherence, and instant 24/7 capacity."
                    }
                  }
                ]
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
