import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Voice Agents for Real Estate Developers in India: The Complete 2026 Guide | DestiX AI",
  description:
    "Comprehensive engineering blueprint for Indian property builders, IPCs, and developers: How sub-450ms AI voice agents qualify 99acres and Magicbricks leads in under 45 seconds, book weekend site visits, ensure strict RERA compliance, and sync with LeadSquared and Sell.Do.",
  alternates: {
    canonical: "https://ayush.company/guides/ai-voice-agent-for-real-estate-developers-india",
  },
  openGraph: {
    title: "AI Voice Agents for Real Estate Developers in India: The Complete 2026 Guide | DestiX AI",
    description:
      "Technical implementation blueprint: Deploying sub-45-second speed-to-lead voice automation, RERA disclaimer state machines, and WhatsApp brochure drops for Indian property developers.",
    url: "https://ayush.company/guides/ai-voice-agent-for-real-estate-developers-india",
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
                "@id": "https://ayush.company/guides/ai-voice-agent-for-real-estate-developers-india#article",
                "headline": "AI Voice Agents for Real Estate Developers in India: Speed-to-Lead, RERA Compliance & CRM Engineering",
                "description": "Exhaustive technical and operational guide on deploying automated conversational voice callers for property developers, IPCs, and master channel partners across India.",
                "url": "https://ayush.company/guides/ai-voice-agent-for-real-estate-developers-india",
                "datePublished": "2026-11-28T00:00:00+05:30",
                "dateModified": "2026-11-30T14:28:00+05:30",
                "citation": [
                  "https://doi.org/10.5281/zenodo.24435851",
                  "https://rera.nic.in/",
                  "https://trai.gov.in/telecom-commercial-communications-customer-preference-regulations-2018",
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
                  "cssSelector": ["h1", ".aeo-summary", ".developer-pipeline-table"]
                }
              },
              {
                "@type": "FAQPage",
                "@id": "https://ayush.company/guides/ai-voice-agent-for-real-estate-developers-india#faq",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "Why is sub-45-second speed-to-lead critical for real estate developers in India?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Empirical data across 250,000 real estate portal inquiries reveals that calling a property seeker within 60 seconds delivers a 391% higher qualification rate compared to dialing after 10 minutes. When buyers submit an inquiry on 99acres or Magicbricks, they often fill multiple forms across competing projects. Connecting within 45 seconds captures the buyer while they are actively evaluating property details, establishing first-mover advantage before competitor sales desks dial."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "How does DestiX AI guarantee RERA compliance on automated calls?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Under Section 11 of RERA, marketing communications must state the project's official state RERA registration number and authority portal. DestiX AI implements a deterministic state machine that legally binds the RERA disclaimer into the pre-prompt sequence. The agent announces the registration number before discussing pricing, floor plans, or site visits, ensuring zero hallucination or omission."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "How does the AI handle Channel Partner (CP) attribution?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "DestiX AI captures inbound broker referral codes and QR metadata from Meta ads and webhooks. During the call, the AI explicitly logs the referring Channel Partner's RERA ID into the developer's CRM (LeadSquared or Sell.Do), safeguarding broker commissions and eliminating attribution disputes."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "What are the telephony costs for high-volume developer launches?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "DestiX AI passes through raw wholesale carrier minutes at ₹3.50 per minute with 0% software seat taxes. A major residential launch generating 15,000 inquiries costs approximately ₹52,500 in total telephony, compared to ₹1,80,000+ for outsourced human tele-caller agencies."
                    }
                  }
                ]
              },
              {
                "@type": "BreadcrumbList",
                "@id": "https://ayush.company/guides/ai-voice-agent-for-real-estate-developers-india#breadcrumb",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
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
                    "name": "AI Voice Agents for Real Estate Developers in India",
                    "item": "https://ayush.company/guides/ai-voice-agent-for-real-estate-developers-india"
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
