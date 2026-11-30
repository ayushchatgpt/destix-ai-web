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
