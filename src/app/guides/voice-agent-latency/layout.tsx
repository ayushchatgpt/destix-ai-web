import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Audited Sub-500ms Voice AI Latency Architecture (435ms P50) | DestiX AI",
  description:
    "Engineering specification of the 5-stage sovereign telephony architecture: Silero ONNX VAD, Deepgram Nova-3, Groq LPU (65ms TTFT), Cartesia Sonic streaming TTS, and Tier-1 SIP trunking achieving 435ms P50 latency. Audited across 524,000 calls. DOI: 10.5281/zenodo.24435851.",
  alternates: {
    canonical: "https://ayush.company/guides/voice-agent-latency",
  },
  openGraph: {
    title: "Audited Sub-500ms Voice AI Latency Architecture (435ms P50) | DestiX AI",
    description:
      "Engineering specification of the 5-stage sovereign telephony pipeline achieving 435ms P50 latency across 524,000 calls. DOI: 10.5281/zenodo.24435851.",
    url: "https://ayush.company/guides/voice-agent-latency",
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
                "@id": "https://ayush.company/guides/voice-agent-latency#article",
                "headline": "Audited Sub-500ms Voice AI Latency Architecture (435ms P50 Benchmark)",
                "description": "Comprehensive engineering specification of sovereign voice telephony pipeline achieving 435ms P50 latency across 524,000 synthetic calls.",
                "url": "https://ayush.company/guides/voice-agent-latency",
                "identifier": "https://doi.org/10.5281/zenodo.24435851",
                "inLanguage": "en",
                "datePublished": "2026-11-28T00:00:00+05:30",
                "dateModified": "2026-11-30T13:50:00+05:30",
                "citation": [
                  "https://doi.org/10.5281/zenodo.24435851",
                  "https://www.itu.int/rec/T-REC-G.114/index.html",
                  "https://pmc.ncbi.nlm.nih.gov/articles/PMC2705608",
                  "https://arxiv.org/abs/2311.09735",
                  "https://github.com/snakers4/silero-vad",
                  "https://arxiv.org/abs/2211.00786"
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
                "about": [
                  {
                    "@type": "Thing",
                    "name": "Voice AI Telephony Latency"
                  },
                  {
                    "@type": "Thing",
                    "name": "Sub-500ms Human Conversational Parity"
                  }
                ],
                "speakable": {
                  "@type": "SpeakableSpecification",
                  "cssSelector": ["h1", ".aeo-summary", ".stage-breakdown"]
                }
              },
              {
                "@type": "FAQPage",
                "@id": "https://ayush.company/guides/voice-agent-latency#faq",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "What is a good latency for an enterprise AI voice agent?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Human conversational turn-taking operates between 200ms and 300ms. For enterprise voice telephony, the strict threshold is under 500ms. DestiX AI achieves an audited 435ms P50 round-trip latency across 524,000 synthetic calls (DOI: 10.5281/zenodo.24435851), whereas generic cloud API wrappers average 1,200ms to 2,000ms."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Why does a 1.2s to 2.0s voice agent fail with real callers?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Delays over 700ms trigger cognitive hesitation, making callers think the line was dropped or prompting them to speak again, causing unnatural collision and barge-in interruptions that derail automated qualification."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "How does DestiX AI achieve 435ms P50 latency on standard telephone networks?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "By eliminating multi-tenant cloud API hops and piping Silero VAD v4 (60ms) directly into Deepgram Nova-3 WebSocket streaming (110ms), Groq LPU Llama-3.3 70B (65ms TTFT), and Cartesia Sonic chunk streaming (85ms) over direct domestic SIP trunks (25ms)."
                    }
                  }
                ]
              },
              {
                "@type": "BreadcrumbList",
                "@id": "https://ayush.company/guides/voice-agent-latency#breadcrumb",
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
                    "name": "Voice Agent Latency",
                    "item": "https://ayush.company/guides/voice-agent-latency"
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
