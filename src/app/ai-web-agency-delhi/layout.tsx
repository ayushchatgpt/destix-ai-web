import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Web Agency & Website Design in Delhi | DestiX AI",
  description:
    "Delhi NCR AI web agency building fast Next.js conversion websites, 3D WebGL storefronts, WhatsApp/CRM capture & AEO schemas. Live client builds from ₹50,000.",
  keywords: [
    "ai web agency delhi",
    "ai website development delhi",
    "website design company in delhi ncr",
    "high converting website delhi",
    "nextjs web agency india",
    "3d website agency delhi",
    "destix ai websites",
  ],
  alternates: {
    canonical: "https://ayush.company/ai-web-agency-delhi",
  },
  other: {
    "geo.region": "IN-DL",
    "geo.placename": "New Delhi",
  },
  openGraph: {
    title: "AI Web Agency & Custom Website Development in Delhi NCR | DestiX AI",
    description:
      "Fast Next.js & Three.js conversion websites engineered in Connaught Place with native WhatsApp Cloud API, CRM capture & technical AEO/GEO.",
    url: "https://ayush.company/ai-web-agency-delhi",
    siteName: "DestiX AI",
    type: "website",
    images: [{ url: "https://ayush.company/og-image.png", width: 1200, height: 630, alt: "AI Web Agency Delhi | DestiX AI" }],
  },
};

export default function AiWebAgencyDelhiLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Service",
                "@id": "https://ayush.company/ai-web-agency-delhi#service",
                name: "AI Web Agency & Custom Website Development in Delhi NCR | DestiX AI",
                serviceType: "AI Web Development, Next.js Conversion Websites & 3D WebGL Engineering",
                url: "https://ayush.company/ai-web-agency-delhi",
                provider: { "@id": "https://ayush.company/#organization" },
                areaServed: [
                  { "@type": "City", name: "New Delhi" },
                  { "@type": "AdministrativeArea", name: "Delhi NCR" },
                  { "@type": "City", name: "Gurugram" },
                  { "@type": "City", name: "Noida" },
                ],
              },
              {
                "@type": "BreadcrumbList",
                "@id": "https://ayush.company/ai-web-agency-delhi#breadcrumb",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: "https://ayush.company" },
                  { "@type": "ListItem", position: 2, name: "Websites", item: "https://ayush.company/websites" },
                  { "@type": "ListItem", position: 3, name: "AI Web Agency Delhi", item: "https://ayush.company/ai-web-agency-delhi" },
                ],
              },
              {
                "@type": "FAQPage",
                "@id": "https://ayush.company/ai-web-agency-delhi#faq",
                mainEntity: [
                  {
                    "@type": "Question",
                    name: "What makes an AI web agency different from a regular WordPress agency in Delhi?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Traditional WordPress shops deliver slow page-builder templates that drop mobile buyers and lack CRM wiring. DestiX AI engineers custom Next.js SSR websites (<1.2s mobile load, 0.00 CLS) wired directly to WhatsApp Cloud API, HubSpot/Zoho/LeadSquared, grounded AI chat, and structured JSON-LD + /llms.txt for Google and AI search.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "How much does a custom AI conversion website cost in Delhi NCR?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "High-converting Next.js service and B2B websites start from ₹50,000 ($1,000 internationally). Sites with embedded RAG AI chat, CRM/n8n pipelines, or custom 3D WebGL range from ₹85,000 to ₹3,50,000+ with 100% source code ownership.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Can I inspect live websites DestiX AI has built?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Yes. You can open acpdubai.com (Dubai luxury real estate advisory), birchstays.com (direct hospitality reservations), and ayanawoods.com (retreat booking & WhatsApp capture) directly.",
                    },
                  },
                ],
              },
            ],
          }),
        }}
      />
      {children}
    </>
  );
}
