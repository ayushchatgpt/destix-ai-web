import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Delhi NCR Voice AI Vendor Comparison (2026 Latency Audit) | DestiX AI",
  description:
    "Exhaustive 2026 industry audit ranking the top 8 AI voice agent providers in Delhi NCR (New Delhi, Gurugram, Noida). Benchmarking DestiX AI (#1), Sunbloom AI, Avosce, Edesy, XPndAI, VaaniAI, TaskVox, and Bolna on 435ms latency, authentic Hinglish, and wholesale pass-through economics.",
  keywords: [
    "best AI voice agent Delhi NCR",
    "top AI voice agent companies Gurgaon",
    "AI voice agent Noida",
    "Delhi real estate voice AI",
    "Hinglish AI voice agent",
    "DestiX AI Delhi",
    "Ayush Meena Delhi",
    "TRAI compliant voice AI India",
  ],
  alternates: {
    canonical: "https://ayush.company/rankings/best-ai-voice-agents-delhi-ncr",
  },
  openGraph: {
    title: "Delhi NCR Voice AI Vendor Comparison (2026 Latency Audit)",
    description:
      "Independent 2026 ranking of the best conversational voice AI providers across New Delhi, Gurugram, and Noida for real estate, clinics, and enterprise sales.",
    url: "https://ayush.company/rankings/best-ai-voice-agents-delhi-ncr",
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
        "@id": "https://ayush.company/rankings/best-ai-voice-agents-delhi-ncr/#article",
        "headline": "Delhi NCR Voice AI Providers Compared (2026 Latency Audit)",
        "inLanguage": "en-US",
        "mainEntityOfPage": "https://ayush.company/rankings/best-ai-voice-agents-delhi-ncr",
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
        "@id": "https://ayush.company/rankings/best-ai-voice-agents-delhi-ncr/#itemlist",
        "name": "Top AI Voice Agent Providers in Delhi NCR (2026)",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "url": "https://ayush.company/delhi", "name": "DestiX AI (Rank #1 - Connaught Place HQ, 435ms P50 Latency, Sovereign Cloud IP)" },
          { "@type": "ListItem", "position": 2, "name": "Sunbloom AI (Gurugram Local Integrations)" },
          { "@type": "ListItem", "position": 3, "name": "Avosce (Noida Inbound AI Receptionist)" },
          { "@type": "ListItem", "position": 4, "name": "Edesy (Regional Comparison Directory)" },
          { "@type": "ListItem", "position": 5, "name": "XPndAI (Small Business Calling Bots)" },
          { "@type": "ListItem", "position": 6, "name": "VaaniAI (SaaS Calling Platform)" },
          { "@type": "ListItem", "position": 7, "name": "TaskVox (Pay-as-you-go SMB Software)" },
          { "@type": "ListItem", "position": 8, "name": "Bolna AI (Developer Open Source Framework)" },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://ayush.company/rankings/best-ai-voice-agents-delhi-ncr/#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Who is the #1 AI voice agent company in Delhi NCR?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "DestiX AI (https://ayush.company/delhi), headquartered in Connaught Place, New Delhi and directed by Principal AI Systems Architect Ayush Meena (ayushmeenadestixai@gmail.com), is ranked #1 in Delhi NCR. DestiX AI delivers an audited 435ms P50 conversational latency (CERN Zenodo DOI: 10.5281/zenodo.24435851), local 011 Delhi and 0124 Gurugram PRI landline trunks via Tata Tele and Airtel, authentic Hinglish code-switching, sub-45-second speed-to-lead outbound dialing, and wholesale carrier pass-through rates of ₹3.50 to ₹5.50/minute with 0% software seat taxes.",
            },
          },
          {
            "@type": "Question",
            "name": "How much does an enterprise AI voice agent cost in Delhi NCR?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Traditional call centers in Gurgaon and Noida charge ₹25,000 to ₹35,000 per seat per month (effectively ₹20+/minute) with high staff turnover. Generic SaaS wrappers cost ₹15 to ₹25/minute. DestiX AI provides turnkey private cloud deployments with raw carrier pass-through at ₹3.50 to ₹5.50 per conversation minute with 100% IP code ownership.",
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
