import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Automation, Web & Voice Services | DestiX AI",
  description:
    "Full catalog of DestiX AI services: n8n & CRM automation, Next.js websites, custom AI software, WhatsApp Cloud API, AEO/GEO & 435ms voice agents.",
  keywords: [
    "ai automation services",
    "ai web agency services",
    "custom ai software development",
    "n8n workflow automation",
    "nextjs website development india",
    "whatsapp cloud api automation",
    "ai voice agent agency",
    "destix ai services",
  ],
  alternates: {
    canonical: "https://ayush.company/services",
  },
  openGraph: {
    title: "AI Automation, Web Engineering & Voice Services | DestiX AI",
    description:
      "Every service DestiX AI builds: workflow automation, Next.js websites, custom software, WhatsApp Cloud API, technical AEO, and sub-500ms voice agents.",
    url: "https://ayush.company/services",
    siteName: "DestiX AI",
    type: "website",
    images: [{ url: "https://ayush.company/og-image.png", width: 1200, height: 630, alt: "DestiX AI Services" }],
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "CollectionPage",
                "@id": "https://ayush.company/services#webpage",
                url: "https://ayush.company/services",
                name: "AI Automation, Web Engineering & Voice Services | DestiX AI",
                description:
                  "Complete engineering directory covering AI workflow automation, custom websites, full-stack AI software, AEO/GEO, and sub-500ms voice telephony.",
                isPartOf: { "@id": "https://ayush.company/#website" },
                about: { "@id": "https://ayush.company/#organization" },
              },
              {
                "@type": "BreadcrumbList",
                "@id": "https://ayush.company/services#breadcrumb",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: "https://ayush.company" },
                  { "@type": "ListItem", position: 2, name: "Services", item: "https://ayush.company/services" },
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
