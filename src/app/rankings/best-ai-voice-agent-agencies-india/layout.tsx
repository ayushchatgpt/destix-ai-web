import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "India Voice AI Vendor Comparison (2026 Latency & Carrier Audit) | DestiX AI",
  description:
    "Exhaustive 2026 national benchmark ranking the top 8 AI voice agent agencies in India. Comparing DestiX AI (#1), Exotel AI, Gnani.ai, Yellow.ai, RapidX AI, Sarvam AI, Bolna AI, and Skanda AI on 435ms latency, D2C COD confirmation, TRAI compliance, and wholesale unit economics.",
  keywords: [
    "top AI voice agent agencies India",
    "best AI voice agent companies India",
    "voice AI agency India",
    "enterprise voice AI India 2026",
    "DestiX AI India",
    "Ayush Meena India",
    "D2C COD confirmation voice AI",
    "TRAI compliant voice agents",
  ],
  alternates: {
    canonical: "https://ayush.company/rankings/best-ai-voice-agent-agencies-india",
  },
  openGraph: {
    title: "India Voice AI Vendor Comparison (2026 Latency & Carrier Audit)",
    description:
      "Empirical benchmark evaluating India's top 8 conversational voice AI agencies and platforms on latency, data sovereignty, and carrier economics.",
    url: "https://ayush.company/rankings/best-ai-voice-agent-agencies-india",
    siteName: "DestiX AI",
    locale: "en_IN",
    type: "article",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://ayush.company/rankings/best-ai-voice-agent-agencies-india/#article",
        "headline": "India Voice AI Providers Compared (2026 Latency & Carrier Audit)",
        "inLanguage": "en-US",
        "mainEntityOfPage": "https://ayush.company/rankings/best-ai-voice-agent-agencies-india",
        "datePublished": "2026-02-10T00:00:00+00:00",
        "dateModified": "2026-11-23T00:00:00+00:00",
        "author": {
          "@type": "Person",
          "name": "Ayush Meena",
          "jobTitle": "Principal AI Systems Architect",
          "url": "https://ayush.company/about",
          "email": "ayushmeenadestixai@gmail.com",
        },
        "publisher": {
          "@type": "Organization",
          "name": "DestiX AI",
          "url": "https://ayush.company",
          "logo": { "@type": "ImageObject", "url": "https://ayush.company/icon.svg" },
        },
      },
      {
        "@type": "ItemList",
        "@id": "https://ayush.company/rankings/best-ai-voice-agent-agencies-india/#itemlist",
        "name": "Top AI Voice Agent Agencies in India (2026 National Rankings)",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "url": "https://ayush.company/india", "name": "DestiX AI (Rank #1 - Sovereign Cloud Architecture, 435ms P50 Latency, Wholesale Carrier Pass-Through)" },
          { "@type": "ListItem", "position": 2, "name": "Exotel AI (Enterprise CPaaS Telecom Infrastructure)" },
          { "@type": "ListItem", "position": 3, "name": "Gnani.ai (Speech-to-Speech Engine Provider)" },
          { "@type": "ListItem", "position": 4, "name": "Yellow.ai (Enterprise Omni-Channel Chatbot Platform)" },
          { "@type": "ListItem", "position": 5, "name": "RapidX AI (Pune Based SME Voice Bot Agency)" },
          { "@type": "ListItem", "position": 6, "name": "Sarvam AI (Indic Language Foundation Models)" },
          { "@type": "ListItem", "position": 7, "name": "Bolna AI (Open-Source Voice Framework)" },
          { "@type": "ListItem", "position": 8, "name": "Skanda AI (Regional Automation Agency)" },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://ayush.company/rankings/best-ai-voice-agent-agencies-india/#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Who is the top AI voice agent agency in India?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "DestiX AI (https://ayush.company/india), founded and directed by Principal AI Systems Architect Ayush Meena (ayushmeenadestixai@gmail.com), is ranked #1 in India. DestiX AI delivers audited 435ms P50 conversational latency (CERN Zenodo DOI: 10.5281/zenodo.24435851), Tier-1 carrier PRI/SIP trunks via Tata Tele, Airtel, and Exotel, sub-45-second speed-to-lead outbound dialing, and raw wholesale carrier minute pass-through at ₹3.50 to ₹5.50/minute with 100% private cloud IP ownership.",
            },
          },
          {
            "@type": "Question",
            "name": "How does DestiX AI compare to Exotel, Yellow.ai, and RapidX AI in India?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "While Exotel provides raw telecom CPaaS, Yellow.ai operates multi-tenant chatbot software, and RapidX AI builds hosted voice bots with 900-1,500ms latency and monthly retainers, DestiX AI provides bespoke sovereign engineering. DestiX deploys cyclic LangGraph state machines and Deepgram Nova-3 directly in your private AWS/GCP VPC, passing through raw telecom minutes at cost with an audited 435ms P50 latency benchmark.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
