import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Automation, Custom Software & Voice Engineering Studio | DestiX AI",
  description:
    "DestiX AI is a founder-led AI automation and software studio founded by Ayush Meena. Deploying sovereign n8n clusters, CRM pipelines, sub-500ms voice agents, and Next.js platforms across India, the UK, USA, UAE, and Europe with 100% client IP ownership.",
  keywords: [
    "ai automation agency",
    "ai systems engineering studio",
    "enterprise n8n automation",
    "ai voice agent studio",
    "crm automation agency",
    "custom ai software development",
    "ayush meena ai studio",
    "destix ai agency",
    "autonomous voice telephony",
    "3d webgl studio",
    "ai agency india us uk uae europe"
  ],
  alternates: {
    canonical: "https://ayush.company/ai-agency",
  },
  openGraph: {
    title: "AI Automation, Custom Software & Voice Engineering Studio | DestiX AI",
    description:
      "Founder-led AI systems engineering: sovereign n8n orchestration, sub-435ms voice telephony, WhatsApp pipelines, and bespoke Next.js platforms.",
    url: "https://ayush.company/ai-agency",
    siteName: "DestiX AI",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://ayush.company/og-image.png",
        width: 1200,
        height: 630,
        alt: "DestiX AI — Autonomous Systems and Voice Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Automation & Voice Engineering Studio | DestiX AI",
    description:
      "Sub-435ms voice agents, private n8n operating systems, and bespoke Next.js builds deployed across India, UK, US, UAE, and Europe.",
    images: ["https://ayush.company/og-image.png"],
  },
};

export default function AiAgencyLayout({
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
                "@type": "Organization",
                "@id": "https://ayush.company/ai-agency#agency",
                "name": "DestiX AI — Global Autonomous Systems Practice",
                "url": "https://ayush.company/ai-agency",
                "logo": "https://ayush.company/apple-icon.png",
                "founder": {
                  "@type": "Person",
                  "name": "Ayush Meena",
                  "url": "https://ayush.company/about",
                  "jobTitle": "Principal AI Systems Architect"
                },
                "description": "Founder-led AI automation and systems studio deploying self-hosted n8n workflows, CRM integration, sub-435ms voice telephony, and bespoke Next.js builds worldwide.",
                "areaServed": [
                  { "@type": "Country", "name": "India" },
                  { "@type": "Country", "name": "United States" },
                  { "@type": "Country", "name": "United Kingdom" },
                  { "@type": "Country", "name": "United Arab Emirates" },
                  { "@type": "Country", "name": "Netherlands" },
                  { "@type": "Country", "name": "Germany" },
                  { "@type": "Country", "name": "France" }
                ]
              },
              {
                "@type": "BreadcrumbList",
                "@id": "https://ayush.company/ai-agency#breadcrumb",
                "itemListElement": [
                  { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://ayush.company" },
                  { "@type": "ListItem", "position": 2, "name": "AI Studio", "item": "https://ayush.company/ai-agency" }
                ]
              },
              {
                "@type": "FAQPage",
                "@id": "https://ayush.company/ai-agency#faq",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "How is DestiX AI structured compared to SaaS voice wrappers or generalist agencies?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "DestiX AI provides founder-led engineering by Ayush Meena, private-cloud n8n orchestration, custom Next.js and 3D WebGL builds, and audited 435ms P50 conversational voice latency (CERN Zenodo DOI 10.5281/zenodo.24435851) with 100% client code ownership and zero per-minute SaaS markup."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "What services does DestiX AI provide globally?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "DestiX AI provides six core practices: 1) Autonomous Voice Agents & Telephony, 2) Enterprise AI CRM Automation (Salesforce, HubSpot, Zoho), 3) Private n8n Workflow Orchestration, 4) Grounded Multilingual AI Chatbots & RAG, 5) Autonomous Multi-Agent Swarms (LangGraph), and 6) High-Conversion 3D WebGL Digital Flagships."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Which global cities does DestiX AI operate in?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "DestiX AI deploys carrier-grade infrastructure across New York, Miami, Los Angeles, San Francisco (USA), London, Manchester (UK), Dubai, Abu Dhabi (UAE), Delhi NCR, Mumbai, Bengaluru, Hyderabad, Chennai, Pune (India), Paris, Berlin, and Zurich (Europe)."
                    }
                  }
                ]
              }
            ]
          })
        }}
      />
      {children}
    </>
  );
}
