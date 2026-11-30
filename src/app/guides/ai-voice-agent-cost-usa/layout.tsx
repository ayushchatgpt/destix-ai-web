import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "What an AI Voice Agent Really Costs a US Business in 2026 (Per Minute & TCO) | DestiX AI",
  description:
    "Complete line-by-line financial breakdown of AI voice agent costs for US businesses in 2026: STT, LLM inference, neural TTS, Twilio/Telnyx SIP trunking, FCC STIR/SHAKEN, and true wholesale pricing ($0.065/min) vs Vapi, Retell, and Bland AI platform markups.",
  alternates: {
    canonical: "https://ayush.company/guides/ai-voice-agent-cost-usa",
  },
  openGraph: {
    title: "What an AI Voice Agent Really Costs a US Business in 2026 (Per Minute & TCO) | DestiX AI",
    description:
      "Line-by-line breakdown of AI voice agent costs for US businesses: wholesale carrier pass-through ($0.065/min) vs SaaS markups, worked 5,000-min and 25,000-min monthly budgets.",
    url: "https://ayush.company/guides/ai-voice-agent-cost-usa",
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
                "@id": "https://ayush.company/guides/ai-voice-agent-cost-usa#article",
                "headline": "What an AI Voice Agent Really Costs a US Business in 2026 (Per Minute, Per Month & True Wholesale TCO)",
                "description": "Exhaustive line-by-line economic specification detailing US telephony carrier rates, token inference billing, and 100% IP ownership vs SaaS vendor lock-in.",
                "url": "https://ayush.company/guides/ai-voice-agent-cost-usa",
                "datePublished": "2026-11-28T00:00:00+05:30",
                "dateModified": "2026-11-30T14:10:00+05:30",
                "citation": [
                  "https://doi.org/10.5281/zenodo.24435851",
                  "https://www.fcc.gov/call-authentication",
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
                "@id": "https://ayush.company/guides/ai-voice-agent-cost-usa#faq",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "How much does an AI voice agent cost per minute for a US business?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "True unbundled carrier costs for a US voice agent run at $0.065 per minute ($0.015 STT + $0.018 LLM + $0.022 TTS + $0.010 Twilio/Telnyx SIP trunking). Platform wrappers like Vapi, Retell, and Bland AI charge between $0.18 and $0.35 per minute due to proprietary SaaS platform markups. DestiX AI passes through raw carrier minutes at wholesale cost ($0.065/min) with 0% software seat taxes."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "What does a US business pay for 5,000 minutes of AI voice calling per month?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "At 5,000 minutes per month, DestiX AI wholesale pass-through costs exactly $325.00/month. On Retell AI or Bland AI, the same 5,000 minutes cost between $700.00 and $1,250.00/month. An in-house US phone team costs between $3,500 and $6,000/month for equivalent talk time."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "What are the hidden telephony costs for US AI calling?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Hidden costs include local DID rental ($1.15/mo per 10-digit number), FCC STIR/SHAKEN Level A attestation fees, carrier spam registration through Free Caller Registry, and outbound answer-machine detection (AMD) compute."
                    }
                  }
                ]
              },
              {
                "@type": "BreadcrumbList",
                "@id": "https://ayush.company/guides/ai-voice-agent-cost-usa#breadcrumb",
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
                    "name": "US Voice AI Cost & TCO",
                    "item": "https://ayush.company/guides/ai-voice-agent-cost-usa"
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
